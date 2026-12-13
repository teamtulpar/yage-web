import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { test } from "node:test";
import ts from "typescript";

const require = createRequire(import.meta.url);
const { NextRequest } = require("next/server");

function loadSource(path, mocks = {}) {
  const modules = new Map();
  function load(filename) {
    if (modules.has(filename)) return modules.get(filename);
    const { outputText } = ts.transpileModule(readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    });
    const exports = {};
    modules.set(filename, exports);
    new Function("exports", "require", outputText)(exports, (id) => {
      if (Object.hasOwn(mocks, id)) return mocks[id];
      if (id.startsWith("@/")) return load(resolve(id.slice(2) + ".ts"));
      if (id.startsWith(".")) return load(resolve(filename, "..", id + ".ts"));
      return require(id);
    });
    return exports;
  }
  return load(resolve(path));
}

const json = (data, headers = {}) => new NextRequest("http://localhost/api/form", {
  method: "POST",
  headers: { "Content-Type": "application/json", ...headers },
  body: JSON.stringify(data),
});

test("form readers validate content, origin and streamed byte limits", async () => {
  const { readForm } = loadSource("src/lib/server/form-request.ts");
  assert.deepEqual(await readForm(json({ name: "Çağrı" }), 64), { name: "Çağrı" });
  assert.equal((await readForm(json(null), 64)).status, 400);
  assert.equal((await readForm(json({}, { Origin: "https://example.org" }), 64)).status, 403);
  assert.equal((await readForm(json({}, { "Content-Type": "text/plain" }), 64)).status, 415);
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('{"name":"'));
      controller.enqueue(new TextEncoder().encode('Çağrı"}'));
      controller.close();
    },
  });
  const request = new Request("http://localhost/api/form", {
    method: "POST", duplex: "half", headers: { "Content-Type": "application/json" }, body: stream,
  });
  assert.equal((await readForm(request, 15)).status, 413);
});

test("local rate limit replies with a retry time", async () => {
  const { formRateLimit } = loadSource("src/lib/server/form-request.ts");
  const limit = formRateLimit("local-test", 2, 60_000);
  assert.equal(await limit(json({})), null);
  assert.equal(await limit(json({})), null);
  const response = await limit(json({}));
  assert.equal(response.status, 429);
  assert.match(response.headers.get("Retry-After"), /^[1-9][0-9]*$/);
});

test("three public forms only send validated rows to the expected mock sheets", async () => {
  const rows = [];
  const mocks = {
    "@/src/lib/server/form-sheets": {
      writeFormRow: (data) => {
        rows.push(data);
        return Response.json({ success: true });
      },
    },
  };
  const route = (form) => loadSource(`src/app/api/${form}/route.ts`, mocks).POST;
  const join = route("join");
  const contact = route("contact");
  const question = route("conference-questions");
  const applicant = { name: "Deneme Kişisi", facultyDept: "Teknoloji", grade: "1. Sınıf", email: "test@example.org", primaryUnit: "Sponsorluk", unitAnswer: "Etkinlik desteği" };

  assert.equal((await join(json({ ...applicant, grade: "Farklı sınıf" }))).status, 400);
  assert.equal((await join(json({ ...applicant, github: "https://example.org/user" }))).status, 400);
  assert.equal((await join(json({ ...applicant, secondaryUnits: ["Sponsorluk"] }))).status, 400);
  assert.equal((await contact(json({ name: "Deneme Kişisi", email: "test@example.org", subject: "belirsiz", message: "Merhaba" }))).status, 400);
  assert.equal((await question(json({ speakerId: "bilinmeyen", question: "Merhaba" }))).status, 400);
  assert.equal(rows.length, 0);

  assert.equal((await join(json(applicant))).status, 200);
  assert.equal((await contact(json({ name: "Deneme Kişisi", email: "test@example.org", subject: "genel", message: "Merhaba" }))).status, 200);
  const firstQuestion = await question(json({ speakerId: "onder-demir", question: "  Bir soru  " }));
  assert.equal(firstQuestion.status, 200);
  assert.deepEqual(rows.map(({ range, row }) => [range, row.length]), [
    ["Başvurular!A:M", 12], ["İletişim!A:E", 4], ["'Code Beyond Soruları'!A:D", 3],
  ]);
  const browserCode = rows[2].row[2];
  assert.deepEqual(rows[2].row, ["Önder Demir", "Bir soru", browserCode]);
  assert.match(browserCode, /^CB-[0-9A-F]{16}$/);
  const cookie = firstQuestion.headers.get("Set-Cookie");
  assert.match(cookie, /^yage-conference-browser=CB-[0-9A-F]{16}; Path=\/api\/conference-questions; Max-Age=2592000; HttpOnly; SameSite=Lax/);
  assert.equal(cookie.split(";")[0], `yage-conference-browser=${browserCode}`);

  const followUp = await question(json({ speakerId: "talha-gunay", question: "İkinci soru" }, { Cookie: cookie.split(";")[0] }));
  assert.equal(followUp.status, 200);
  assert.equal(followUp.headers.get("Set-Cookie"), null);
  assert.deepEqual(rows[3].row, ["Talha Günay", "İkinci soru", browserCode]);

  const otherBrowser = await question(json({ speakerId: "onder-demir", question: "Başka soru" }));
  assert.equal(otherBrowser.status, 200);
  assert.notEqual(rows[4].row[2], browserCode);

  const invalidCookie = await question(json({ speakerId: "onder-demir", question: "Yeni soru" }, { Cookie: "yage-conference-browser=gecersiz" }));
  assert.equal(invalidCookie.status, 200);
  assert.match(rows[5].row[2], /^CB-[0-9A-F]{16}$/);
});

test("event slugs are unique, dates are valid and referenced assets exist", () => {
  const { events, showcaseImages } = loadSource("src/data/events.ts");
  const { teamMembers } = loadSource("src/data/team.ts");
  const { conferenceSpeakers } = loadSource("src/data/conference.ts");
  assert.equal(new Set(events.map(({ slug }) => slug)).size, events.length);
  for (const { slug, isoDate, date } of events) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    if (isoDate) assert.ok(Number.isFinite(Date.parse(isoDate)), slug);
    else assert.match(date, /^\d{4}$/, slug);
  }
  const assets = [
    ...showcaseImages, ...events.flatMap(({ image, gallery }) => [image, ...(gallery ?? [])]),
    ...teamMembers.map(({ photo }) => photo), ...conferenceSpeakers.map(({ portrait }) => portrait),
  ];
  for (const asset of assets.filter(Boolean)) assert.ok(existsSync("public" + asset), asset);
});

test("Sheets write settings preserve RAW columns and sanitize upstream failures", async (t) => {
  const envKeys = ["GOOGLE_CLIENT_EMAIL", "GOOGLE_PRIVATE_KEY", "GOOGLE_SPREADSHEET_ID"];
  const previous = envKeys.map((key) => process.env[key]);
  envKeys.forEach((key) => { process.env[key] = "mock-only"; });
  t.after(() => envKeys.forEach((key, i) => {
    if (previous[i] === undefined) delete process.env[key];
    else process.env[key] = previous[i];
  }));
  const logs = t.mock.method(console, "error", () => {});
  let failed = false;
  let recorded;
  const { writeFormRow } = loadSource("src/lib/server/form-sheets.ts", {
    googleapis: {
      google: {
        auth: { GoogleAuth: class {} },
        sheets: () => ({
          spreadsheets: { values: { append: async (data, options) => {
            recorded = { data, options };
            if (failed) throw Object.assign(new Error("server-only mock error detail"), { response: { status: 502 } });
          } } },
        }),
      },
    },
  });
  const submission = { form: "contact", range: "İletişim!A:E", row: ["Kişi", "test@example.org", "genel", "=örnek"], unavailable: "Tekrar deneyin.", success: "Alındı." };
  assert.equal((await writeFormRow(submission)).status, 200);
  assert.equal(recorded.data.valueInputOption, "RAW");
  assert.deepEqual(recorded.data.requestBody.values[0].slice(1), submission.row);
  assert.equal(recorded.options.retry, false);
  assert.equal(recorded.options.timeout, 8000);

  failed = true;
  const result = await writeFormRow(submission);
  assert.equal(result.status, 503);
  assert.deepEqual(await result.json(), { error: submission.unavailable });
  const log = logs.mock.calls[0].arguments[0];
  assert.equal(log.requestId, result.headers.get("X-Request-Id"));
  assert.equal(log.providerStatus, 502);
  assert.deepEqual(Object.keys(log).sort(), ["category", "form", "providerStatus", "requestId"]);
});

test("printed QR redirects without caching", () => {
  const response = loadSource("src/app/qrcode/1/route.ts").GET();
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), "/code-and-beyond");
  assert.equal(response.headers.get("cache-control"), "no-store");
});
