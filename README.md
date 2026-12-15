# Gold Standard Analytics MCP server

Gold Standard Analytics (GSA) is an analytical testing laboratory in Houston, Texas. Its remote [Model Context Protocol](https://modelcontextprotocol.io) server lets an AI assistant work with the lab the way a signed-in customer does on [goldstandardanalytics.com](https://www.goldstandardanalytics.com): browse the test catalog and prices, prepare server-priced quotes, place and track testing orders with your approval, read published certificates of analysis (COAs), and verify any GSA certificate by its accession number.

```
https://www.goldstandardanalytics.com/api/mcp
```

Streamable HTTP. Sign in with OAuth 2.1 (PKCE), which MCP clients discover from the server, or send an API key from Account > Developer API as `Authorization: Bearer gsa_live_…`. Registry name: `com.goldstandardanalytics/lab-testing`.

This repository holds client configurations, a Claude plugin (full server, at the root), a Claude directory plugin (`claude-directory/`: the reduced Claude edition at `/api/mcp/claude`, which never charges a card, with three skills), a Codex plugin marketplace, a Gemini CLI extension, an Antigravity plugin, an Agent Plugins manifest (Codex, Grok Build, Kiro) and Agent Skills. The server itself is hosted by Gold Standard Analytics; nothing here runs it.

## Connect

| Client | How |
| --- | --- |
| **Claude** (claude.ai, Desktop) | Settings > Connectors > Add custom connector, paste the URL above, Connect and sign in. One-click: [add the connector](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Gold%20Standard%20Analytics&connectorUrl=https%3A%2F%2Fwww.goldstandardanalytics.com%2Fapi%2Fmcp) |
| **Claude Code** | `claude mcp add --transport http gold-standard-analytics https://www.goldstandardanalytics.com/api/mcp`, then `/mcp` and Authenticate. With skills: `claude plugin marketplace add goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents` then `claude plugin install gold-standard-analytics@gold-standard-analytics` |
| **ChatGPT** | On the web: Plugins > + > Add custom MCP server, enter the URL, choose OAuth, then Create as a plugin and install it. OpenAI documents this for Business and Enterprise/Edu workspaces (admins create it); other plans are not documented. A directory listing is planned |
| **Codex** | `~/.codex/config.toml` ([example](examples/codex-config.toml)), then `codex mcp login gold-standard-analytics`; or `codex plugin marketplace add goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents` |
| **VS Code** (GitHub Copilot) | [Install in VS Code](vscode:mcp/install?%7B%22name%22%3A%22gold-standard-analytics%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwww.goldstandardanalytics.com%2Fapi%2Fmcp%22%7D), or `.vscode/mcp.json` ([example](examples/vscode-mcp.json)) |
| **Cursor / Grok Build** | [Add to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=gold-standard-analytics&config=eyJ1cmwiOiJodHRwczovL3d3dy5nb2xkc3RhbmRhcmRhbmFseXRpY3MuY29tL2FwaS9tY3AifQ%3D%3D), or `~/.cursor/mcp.json` ([example](examples/cursor-mcp.json)) |
| **Gemini CLI** | `gemini extensions install https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`, then `/mcp auth gold-standard-analytics` |
| **Windsurf / Devin Desktop** | MCP settings, [example](examples/windsurf-mcp_config.json) |
| **Cline** | `cline_mcp_settings.json`, [example](examples/cline_mcp_settings.json); an agent can follow [llms-install.md](llms-install.md) |
| **LM Studio** | [Add to LM Studio](lmstudio://add_mcp?name=gold-standard-analytics&config=eyJ1cmwiOiJodHRwczovL3d3dy5nb2xkc3RhbmRhcmRhbmFseXRpY3MuY29tL2FwaS9tY3AifQ%3D%3D) |
| **Kiro** | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=gold-standard-analytics&config=%7B%22url%22%3A%22https%3A%2F%2Fwww.goldstandardanalytics.com%2Fapi%2Fmcp%22%7D) |
| **Hermes Agent** | `hermes mcp add gold-standard-analytics --url https://www.goldstandardanalytics.com/api/mcp --auth oauth`, then `hermes mcp login gold-standard-analytics`. Skills: `hermes skills tap add goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents` |
| **OpenClaw** | Add the URL above as a remote MCP server ([OpenClaw MCP docs](https://docs.openclaw.ai/cli/mcp/registry.md)); the skills in `skills/` follow the same SKILL.md format |
| **Perplexity** | Plugins > Add custom, paste this repository's URL; connectors come from `mcp.json` (OAuth sign-in) |
| **Mistral Le Chat** | Admin: Connectors > custom MCP connector, URL above, OAuth 2.1 ([docs](https://docs.mistral.ai/le-chat/knowledge-integrations/connectors/mcp-connectors)) |
| **Manus** | Connectors > Create > MCP server, URL above |
| **Goose, Warp, Zed, Letta** | Add the URL above as a remote (Streamable HTTP) MCP server in each app's MCP settings; in Goose use `goose configure` |
| **Docker MCP Toolkit** | After the catalog listing: `docker mcp server enable gold-standard-analytics` |
| **stdio-only clients** | The published `mcp-remote` bridge: [example](examples/stdio-bridge.json) |
| **`gsa` command line** | `npm i -g @gold-standard-analytics/cli`, or one file with no dependencies, Node 20 or later (below) |

### The `gsa` command line

```bash
npm i -g @gold-standard-analytics/cli   # then: gsa login, gsa help
```

Or without npm:

```bash
curl -fsSLO https://www.goldstandardanalytics.com/cli/gsa.mjs
curl -fsSLO https://www.goldstandardanalytics.com/cli/gsa.mjs.sha256
shasum -a 256 -c gsa.mjs.sha256
export GSA_API_KEY=gsa_live_…        # from Account > Developer API, or run: node gsa.mjs login
node gsa.mjs help
```

For React and Next.js stores, certificate badges and the verified link come from [`@gold-standard-analytics/coa`](https://www.npmjs.com/package/@gold-standard-analytics/coa).

The CLI talks to the same REST API as the server (`/api/v1/agent`, [OpenAPI](https://www.goldstandardanalytics.com/api/v1/openapi.json)), never prints your key and never takes a card number.

## What it can do

- **Catalog:** tests, packages, current list prices and sample requirements; whether a test is offered and who performs it.
- **Quotes and orders:** server-priced, locked quotes; live USPS prices (Ground Advantage, Priority Mail, Priority Mail Express) for the prepaid inbound label; orders placed only after you approve the exact total.
- **Tracking:** stage-by-stage progress with real timestamps, invoices, shipments, door pickups and the chain of custody of each sample.
- **Results:** published certificates with per-analyte results, a plain-language reading of each row, signed PDF links and instrument data.
- **Verification:** any GSA certificate by accession number, link or QR code, including withdrawn and superseded ones.
- **Support and developer tools:** support tickets, add-on testing requests, signed webhooks, API keys and an activity log.

### Tools by area

120 tools (78 read-only, 42 that change something, 6 destructive). The full table with permissions is in [docs/tools.md](docs/tools.md).

| Area | Tools | Examples |
| --- | ---: | --- |
| Catalog, methods, instruments | 6 | `gsa.catalog.list`, `gsa.catalog.check_offering`, `gsa.method.list` |
| Quotes and orders | 23 | `gsa.quote.create`, `gsa.quote.shipping`, `gsa.order.create`, `gsa.order.eta`, `gsa.order.custody.get` |
| Invoices, payments, reports | 17 | `gsa.invoice.get`, `gsa.payment.pay_options`, `gsa.payment.saved_card.charge`, `gsa.report.spend` |
| Shipping | 3 | `gsa.shipment.get`, `gsa.shipment.label.download` |
| Results and certificates | 17 | `gsa.result.analytes.list`, `gsa.result.explain`, `gsa.coa.verify`, `gsa.coa.verify_url`, `gsa.coa.library.search` |
| Support | 5 | `gsa.support.create`, `gsa.support.reply` |
| Account | 12 | `gsa.account.status`, `gsa.address.list`, `gsa.usage.get` |
| Developer and security | 13 | `gsa.webhook.create`, `gsa.api_key.create`, `gsa.audit.list` |
| Membership, group tests, affiliates, refunds | 24 | `gsa.membership.get`, `gsa.pool.list_open`, `gsa.affiliate.get`, `gsa.refund.request` |

Which tools a connection sees depends on the permissions it was granted. Prompts: `order-testing`, `verify-coa`, `track-order`. Resources: `gsa://docs/quickstart` and three more.

## Skills

[Agent Skills](https://agentskills.io/specification) in `skills/`, also loaded by the Claude plugin:

| Skill | For |
| --- | --- |
| `gsa-choose-a-test` | What the lab offers, who performs it, list prices and what to send |
| `gsa-order-testing` | Quote, shipping label, order after approval, invoice link, paying |
| `gsa-track-order` | Progress, payment, shipping, custody, results |
| `gsa-read-a-coa` | Reading a certificate's rows, methods and signed PDF as printed |
| `gsa-verify-certificate` | Is a certificate genuine, current, superseded or withdrawn |

## Safety

- **Approval and retries.** Tools that change something need the user's explicit approval (`confirm: true`) and carry an idempotency key, so a retry never acts twice. Destructive tools (cancel a membership, revoke a key, delete an address, cancel a group test) need a typed confirmation phrase. Every non-read call is written to an activity log (arguments hashed) that you can read with `gsa.audit.list`.
- **Prices and limits.** Prices come only from the server. Quotes are locked and expire. Every connection has per-order and daily spend limits. Orders: `gsa.order.create` creates an unpaid invoice and buys the prepaid inbound shipping label for the order.
- **Payments, stated plainly.**
  - The default way to pay is the Gold Standard Analytics invoice page (card fields are the card processor's hosted fields, or bank transfer). `gsa.payment.pay_options` lists every way an invoice can be paid for the connection and why any are unavailable.
  - **A saved-card charge exists:** `gsa.payment.saved_card.charge` pays one of the account's own open invoices in full with a card already saved on the account. It is off by default. It needs the `payments:charge` permission, which no API key has unless the account holder adds it. It stays within the key's per-charge cap and daily cap, needs the invoice amount you showed the user (nothing is charged if it changed), an idempotency key and the typed confirmation `PAY <reference>`, and only one card charge per account can run at a time. It never accepts or returns a card number, and it can only pay the account holder's own invoices.
  - USDC: when enabled for the account, `gsa.payment.crypto.create` returns a deposit address, the exact amount and an expiry for the payer to send from their own wallet.
  - Refunds and affiliate payouts only file requests that staff decide.
- **Reduced profile for directories.** <!-- directory-profile --> Connectors listed in the Claude and ChatGPT directories connect with a reduced permission set that leaves out card charges, refunds and key management. <!-- /directory-profile -->
- **Results.** Results are released only after laboratory review. No tool can change, hide or delete a certificate. Certificates are private by default; the owner of an order chooses whether one is public.
- **No promises about time.** Gold Standard Analytics publishes no turnaround estimates, and the tools never promise a date.
- **No advice.** The tools and skills give no medical, dosing or usage advice and never recommend where to buy a product.
- **Untrusted text.** Text other people wrote (certificate notes, support replies, names) is returned as data, with invisible characters removed.

## About the laboratory

Gold Standard Analytics tests materials that customers send it, such as dietary supplements, cosmetics and raw materials, and issues a certificate of analysis for each sample. ISO/IEC 17025 accreditation (through PJLA) and DEA registration are in progress; the laboratory does not hold either today.

## Repository layout

| Path | What it is |
| --- | --- |
| `server.json` | Manifest for the [official MCP Registry](https://registry.modelcontextprotocol.io) |
| `.claude-plugin/`, `.mcp.json`, `skills/` | Claude plugin and marketplace |
| `.agents/plugins/` | Codex plugin marketplace |
| `gemini-extension.json`, `GEMINI.md` | Gemini CLI extension |
| `plugin.json`, `mcp.json` | Agent Plugins manifest (Codex, Grok Build, Kiro; also the base of a ChatGPT plugin package) |
| `.antigravity-plugin/`, `mcp_config.json` | Antigravity plugin |
| `glama.json` | Glama listing metadata |
| `llms-install.md` | Instructions an agent can follow to install the server |
| `examples/` | Client configurations |
| `docs/tools.md` | Tool reference |
| `submissions/`, `site-files/`, `SUBMISSIONS.md` | Listing drafts and files for the website |
| `assets/` | Logos and icons |

## Links

- Documentation: https://www.goldstandardanalytics.com/developers/docs and https://www.goldstandardanalytics.com/developers/docs/use-with-ai
- REST API and OpenAPI: https://www.goldstandardanalytics.com/api/v1/openapi.json
- Privacy policy: https://www.goldstandardanalytics.com/privacy
- Terms: https://www.goldstandardanalytics.com/terms
- Refunds: https://www.goldstandardanalytics.com/refunds
- Support: team@goldstandardanalytics.com

## License

MIT, see [LICENSE](LICENSE). The license covers the files in this repository, not the Gold Standard Analytics service, whose use is governed by its [Terms](https://www.goldstandardanalytics.com/terms).
