# Verification commands

This repository's `npm run check` command syntax-checks the app's routing helpers and both deferred browser scripts. `npm run build` runs the production Next.js build. The existing `tests/` directory contains additional historical harnesses; they are not wired to `npm test` and some expect a previously used static-site layout.

The workspace migration contract is:

- Current storage: `vanguard-ops-demo-v1`.
- Read-only compatibility source: the encoded prior storage identifier, consulted only when the current key is absent.
- Migrated records are normalized before rendering and written to the current key.

Public routing is listed in [route-disposition.md](./route-disposition.md). The public sitemap contains the 27 canonical routes; the workspace is excluded and marked `noindex`. Five historic URL spellings redirect permanently, and the retired author route returns HTTP 410.

For deployment preparation, run `npm ci`, `npm run check`, and `npm run build` from the repository root. No test credentials or production secrets are needed.
