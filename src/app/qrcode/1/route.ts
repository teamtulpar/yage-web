import { siteConfig } from "../../../data/config";

export function GET() {
    return new Response(null, {
        status: 302,
        headers: {
            Location: siteConfig.social.instagram,
            "Cache-Control": "no-store",
        },
    });
}
