export function GET() {
    return new Response(null, {
        status: 302,
        headers: {
            Location: "/code-and-beyond",
            "Cache-Control": "no-store",
        },
    });
}
