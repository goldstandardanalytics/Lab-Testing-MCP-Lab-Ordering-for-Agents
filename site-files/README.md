# Files for the website

These files belong on goldstandardanalytics.com, not in this repository's runtime. They give directories, scanners and graders what they look for. Nothing here is served from GitHub.

| File here | Serve it at | Content type | Read by |
| --- | --- | --- | --- |
| `api-mcp-server-card.json` | `https://www.goldstandardanalytics.com/api/mcp/server-card` | `application/mcp-server-card+json` | MCP Server Card consumers (SEP-2127, the recommended location is the MCP URL plus `/server-card`) |
| `well-known/ai-catalog.json` | `https://www.goldstandardanalytics.com/.well-known/ai-catalog.json` | `application/json` | The one well-known path the Server Card extension defines; points at the card above |
| `well-known/mcp/server-card.json` | `https://www.goldstandardanalytics.com/.well-known/mcp/server-card.json` | `application/json` | Scanners that fall back to the older static-card convention (Smithery-style). Carries `serverInfo` and `authentication` only; fill `tools` from `tools/list` if a scanner needs them |
| `well-known/skills/index.json` and `well-known/skills/<name>/SKILL.md` | `https://www.goldstandardanalytics.com/.well-known/skills/index.json` and `/.well-known/skills/<name>/SKILL.md` | `application/json`, `text/markdown` | Skill clients that read a site's skills index (Hermes `well-known:` source, the `skills` CLI): shape `{"skills":[{"name","description","files":["SKILL.md"]}]}`. Copies of the five skills; regenerate when `skills/` changes |
| `well-known/apis.json` | `https://www.goldstandardanalytics.com/.well-known/apis.json` (and optionally `/apis.json`) | `application/json` | APIs.io and other APIs.json crawlers (spec 0.25) |

Serve all of them without a redirect, without a bot challenge and with `Access-Control-Allow-Origin: *`. The card endpoint also wants `Access-Control-Allow-Methods: GET`, `Access-Control-Allow-Headers: Content-Type, If-None-Match`, `Access-Control-Expose-Headers: ETag`, `Cache-Control: public, max-age=3600` and an `ETag`.

Also worth doing on the site side:

- Fill `info.contact` and `info.termsOfService` in `/api/v1/openapi.json`.
- Keep `/api/mcp`, `/api/oauth/*`, `/.well-known/*` and the icon files out of bot-protection and firewall challenges; unauthenticated calls to `/api/mcp` must keep answering 401, never 403.
- Update `version` in the card files whenever `server.json` changes.
- The `$schema` URL of the official card currently returns 404 at static.modelcontextprotocol.io; only its pattern is checked.
