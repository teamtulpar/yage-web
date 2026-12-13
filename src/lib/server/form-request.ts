import { isIP } from "node:net";
import { createHash } from "node:crypto";

export function formError(error: string, status = 400, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers });
}

export async function readForm(request: Request, maxBytes: number) {
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      (origin && origin !== new URL(request.url).origin)) {
    return formError("İstek bu siteden gönderilmelidir.", 403);
  }

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return formError("JSON biçiminde gönderim yapın.", 415);
  }

  const tooLarge = () => formError("Gönderim boyutu sınırı aşıldı.", 413);
  if (Number(request.headers.get("content-length")) > maxBytes) return tooLarge();

  const reader = request.body?.getReader();
  if (!reader) return formError("Geçersiz gönderim.");

  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let text = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        void reader.cancel().catch(() => {});
        return tooLarge();
      }
      text += decoder.decode(value, { stream: true });
    }
    const body: unknown = JSON.parse(text + decoder.decode());
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return formError("Geçersiz gönderim.");
    }
    return body as Record<string, unknown>;
  } catch {
    return formError("Geçersiz gönderim.");
  } finally {
    reader.releaseLock();
  }
}

export function field(value: unknown, maxLength: number, optional = false) {
  if (value === undefined && optional) return "";
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return (optional || trimmed) && trimmed.length <= maxLength ? trimmed : null;
}

export function emailField(value: unknown) {
  const email = field(value, 254);
  return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export function profileField(value: unknown, domain: string) {
  const profile = field(value, 250, true);
  if (!profile) return profile;
  try {
    const url = new URL(profile);
    if (url.protocol === "https:" && !url.username && !url.password &&
        !url.port && [domain, `www.${domain}`].includes(url.hostname)) return url.href;
  } catch {
    return null;
  }
  return null;
}

export function formRateLimit(form: string, maxRequests: number, windowMs: number) {
  const requests = new Map<string, number>();
  let resetAt = 0;

  return async (request: Request) => {
    const now = Date.now();
    const forwarded = process.env.VERCEL === "1"
      ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
      : undefined;
    const ip = forwarded && isIP(forwarded) ? forwarded : "local";
    const blocked = (retryAfter: number) => formError("Çok fazla gönderim yapıldı. Biraz sonra tekrar deneyin.", 429, {
      "Retry-After": String(retryAfter),
    });
    const { FORM_REDIS_REST_URL, FORM_REDIS_REST_TOKEN } = process.env;
    if (FORM_REDIS_REST_URL && FORM_REDIS_REST_TOKEN) {
      const key = createHash("sha256").update(ip).digest("hex");
      const seconds = Math.ceil(windowMs / 1000);
      try {
        const response = await fetch(FORM_REDIS_REST_URL, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${FORM_REDIS_REST_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify([
            "EVAL",
            "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return {n,redis.call('TTL',KEYS[1])}",
            1, `yage:forms:${form}:${key}`, seconds,
          ]),
          signal: AbortSignal.timeout(1500),
          cache: "no-store",
        });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data.result) && typeof data.result[0] === "number" && typeof data.result[1] === "number") {
            return data.result[0] > maxRequests ? blocked(Math.max(1, data.result[1])) : null;
          }
        }
      } catch {
        // Keep the forms usable through a temporary rate-limit service outage.
      }
      console.warn({ form, category: "shared_rate_limit_unavailable" });
    }
    if (now >= resetAt) {
      requests.clear();
      resetAt = now + windowMs;
    }

    const count = requests.get(ip) ?? 0;
    if (count >= maxRequests || (!requests.has(ip) && requests.size >= 2048)) {
      return blocked(Math.ceil((resetAt - now) / 1000));
    }
    requests.set(ip, count + 1);
    return null;
  };
}
