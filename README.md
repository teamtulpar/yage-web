# YAGE Web

Next.js 16 / React 19 community website.

## Development

Run `npm ci` and `npm run dev`. Before merging, run `npm run lint`, `npm test` and `npm run build`.

## Integrated content

The gallery uses stable `/galeri?photo=…` links for individual images. Previously shared `foto` and `vitrin` links still resolve. Inter and Rowdies are bundled locally.

## Google Sheets

Set `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY` and `GOOGLE_SPREADSHEET_ID` in the runtime environment. Share the destination spreadsheet with the service account. Contact messages append to `İletişim!A:E`, applications to `Başvurular!A:M`, and conference questions to `Code Beyond Soruları!A:D`. All write RAW values and report success after Google confirms the write. Use a separate spreadsheet for manual end-to-end tests. Automated tests use a mock and require no credentials.

To share form request limits across instances, configure `FORM_REDIS_REST_URL` and `FORM_REDIS_REST_TOKEN` for a Redis REST endpoint that supports `EVAL`. Without those variables or during a Redis outage, the server uses a bounded in-memory counter. On Vercel the limit keys use its verified forwarding header. On other hosts the fallback shares one bucket per form.
