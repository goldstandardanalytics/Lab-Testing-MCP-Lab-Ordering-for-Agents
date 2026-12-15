# Submissions: what to do, in what order

Most listings below were submitted on 9 Dec 2026 (see the status table); the rest wait on the owner or on the website session. These are the exact steps, URLs and ready-to-paste values. Long descriptions are in [submissions/listing-copy.md](submissions/listing-copy.md): the **directory profile** text for listings whose connection uses the reduced permission set, the **full profile** text for developer directories. Research behind every listing: the report `Connector-Marketplaces-2026-12-09.md` (Marketing and Advertising folder), section letters in brackets below.

Common values: name `Gold Standard Analytics`; server URL `https://www.goldstandardanalytics.com/api/mcp`; repository `https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`; docs `https://www.goldstandardanalytics.com/developers/docs/use-with-ai`; privacy `https://www.goldstandardanalytics.com/privacy`; terms `https://www.goldstandardanalytics.com/terms`; support `team@goldstandardanalytics.com` (no phone number, by rule); one-liner (96) `Quote, order and track analytical lab testing, read results and verify certificates of analysis.`; icons in `assets/` (512, 400, 256, 128, 64, 48; light and dark marks).

## Repository rename (9 Dec 2026)

The public repository was renamed to **`goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`** (exact case): https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents . GitHub redirects the old `lab-testing-mcp` path, which keeps already-submitted forms working (they are left as submitted); every file in this repository, the registry entry (`server.json` 2.0.2) and the open third-party pull requests now use the new URL. Version 2.0.2 of the manifests and skills matches `server.json`.

## Status (updated 9 Dec 2026, after the second pass: agent clients, skills and more directories)

Done through the owner's Chrome (signed in with GitHub as `goldstandardanalytics`) and `gh` as Chain-Haven. Nothing was paid, no password typed, no email sent. "Pending owner" means a form is filled and waiting in an open Chrome tab, or an owner click or site change is needed.

| # | Listing | Status | Link / detail |
| --- | --- | --- | --- |
| 1 | Official MCP Registry 2.0.2 | Done (by the main session; 2.0.1 was published first, 2.0.2 carries the renamed repository URL) | https://registry.modelcontextprotocol.io/v0.1/servers?search=com.goldstandardanalytics |
| 2 | Glama claim + test profile | **Claimed** (ownership verified 9 Dec by DNS TXT `_glama-claim.goldstandardanalytics.com`) | https://glama.ai/mcp/connectors/com.goldstandardanalytics/lab-testing . Still to do: Admin > Test Profile with the reviewer sandbox account, so the hourly health check passes |
| 3 | Grok Build community directory | **Submitted** | https://grok-build.directory/plugins/gold-standard-analytics (listed after its security scan; scan was running). GitHub OAuth authorized for "Cursor Directory" (email read-only) |
| 3b | Grok marketplace official form | **Pending owner** | Filled, not submitted: it has a required attestation "I've tested it locally and in the app" and says submitting agrees to the Publisher Terms. Test the install in Cursor (deeplink in the README), tick the box and click Submit in the open tab "Submit a plugin \| Grok" |
| 4 | Antigravity interest form | **Submitted** (9 Dec, owner said yes to the commitment) | Google Form confirmed "Your response has been recorded"; answers used team@goldstandardanalytics.com. Google replies by email, if at all |
| 5 | mcpservers.org | **Submitted** (free plan) | Review within 2 weeks; approval email goes to team@ |
| 6 | mcp.tc | **Listed** | Status page https://mcp.tc/s/yrhyraZ7KCf7gu7m shows Queued, Checking, Reviewing and Listed all done (checked later on 9 Dec) |
| 7 | API Tracker | **Submitted** (MCP server listing; email verified 9 Dec, reference 5fdf6b811f6b46ba2ed43ac2) | Editorial review. The API-type listing is not filed yet |
| 7b | API Tracker, API-type listing | **Submitted, email verification pending** | "Gold Standard Analytics Agent API" (OpenAPI https://www.goldstandardanalytics.com/api/v1/openapi.json); the verification link was sent to team@goldstandardanalytics.com on 9 Dec: click it, as for the first listing |
| 8 | APIs.guru | **Submitted** | Issue https://github.com/APIs-guru/openapi-directory/issues/5090 |
| 9 | Kiro registry | **Pending owner** | Form filled, not submitted (submit means agreeing to the Kiro Registry Publisher Terms). The README now carries the "Add to Kiro" link, privacy and support links the form requires. Review the open "Share what you've built \- Kiro" tab (logo already uploaded) and click Submit |
| 10 | MCP Market | Skipped | The only option on the form is the $29 paid listing; no free path visible |
| 11 | LobeHub | **Pending owner** | Publishing is a CLI flow that needs a LobeHub sign-in and GitHub connect (Node 22+): `npx -y @lobehub/market-cli login`, `npx -y @lobehub/market-cli github connect`, `npx -y @lobehub/market-cli plugin submit https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`, then `npx -y @lobehub/market-cli plugin list --output json` |
| 12 | mcp.so | Skipped | The only option on the form is the $39 paid submission |
| 13 | Docker MCP Catalog | **PR open** | https://github.com/docker/mcp-registry/pull/8521 (CI needs a Docker maintainer to approve the first run) |
| 14 | Kilo marketplace | **PR open** | https://github.com/Kilo-Org/kilo-marketplace/pull/1046 (follow-up commit switched the repo URL to the renamed repository; the other three PR bodies were edited the same way) |
| 15 | Obot catalog | **PR open** | https://github.com/obot-platform/mcp-catalog/pull/1771 |
| 16 | Raycast | **PR open** | https://github.com/raycast/extensions/pull/34722 |
| 17 | Cline | **Pending owner** | The issue template has two required attestations (Cline set it up from the README alone; server is stable) that need a real test in Cline first. Draft body in section 4 below |
| 18 | Microsoft MCP Center | **Commented** | https://github.com/Azure/mcp-center/issues/4#issuecomment-7560586546 |
| 19 | awesome-remote-mcp-servers | **PR open** (9 Dec) | https://github.com/punkpeye/awesome-remote-mcp-servers/pull/7783 (as Chain-Haven, repo starred first as required). Entry under Science & Research, OAuth marker; the PR names https://www.goldstandardanalytics.com/developers/docs/use-with-ai (section "Where to find this connector") as the GSA page linking to the Glama listing. CI `check-submission` was running at last look; watch for a label or a maintainer comment |
| 20 | Anthropic connector (portal) | **Filled through step 6, not submitted** (9 Dec, after #352 went live) | Open Chrome tab "Submit an MCP connector \| Submissions - Claude" (draft kept only while the tab stays open). The Claude edition was added as a custom connector in the owner's Claude Settings (URL only, never signed in): 28 tools, 25 read-only, 3 write, no annotation flags. Section 6 lists what is left. The plugin bundle (with skills) is a separate submission, not started |
| 21 | ChatGPT directory, WooCommerce.com | Held | Owner decision; see the report sections I2 and I3 |
| 22 | APIs.io | **Filled, owner click pending** (CAPTCHA) | https://apis.io/add/ is filled in the open "Add API \| APIs.io" tab (APIs.json URL `/apis.json`, docs, notes with OpenAPI, MCP, server card, llms.txt; newsletter box unticked). It has a Cloudflare "Verify you are human" check that must be ticked by a person, then click Send to apis.io. Alternative: email info@apis.io with the same text |
| 23 | GitHub MCP Registry, Langdock, mcp.directory | **Emails drafted** | Section 3 below; not sent |
| 24 | AgentShare | **Submitted** (9 Dec) | https://agentshare.dev/registry ; 24 to 48 h review. The private owner-key status link is in the owner notes folder, not in git |
| 25 | Hermes (Nous Research) plugin catalog | **PR open** (as Chain-Haven) | https://github.com/NousResearch/hermes-agent/pull/166931 : one file `plugin-catalog/gold-standard-analytics.yaml`, sha pinned to `458e9356cf80cc6a03ea7833e21d5a5384f8db0b` (tag v2.0.2), rule-13 disclosures in the description. `hermes plugins validate` passed with one warning (the `extensions` block in `plugin.json`). Maintainers may want a `hermes mcp add` demo; re-pin the sha if the repo changes before merge |
| 26 | ClawHub (OpenClaw) skills | **Pending owner** | Import-from-GitHub flow is filled in the open "Import from GitHub \| ClawHub" tab: the five `skills/` entries, display names \"GSA: choose a lab test\" etc., slugs `gsa-*`. The last step needs the owner to tick \"I have the rights to publish these skills under MIT-0\" (ClawHub licenses every skill MIT-0; this repo is MIT) and click Publish selected. The CLI route (`clawhub login`) was declined because it creates a full API token |
| 27 | AgenticSkills | **Submitted** twice (9 Dec): MCP server entry and one skills entry | Triaged weekly; no reply expected |
| 28 | Perplexity connector form | **Not submitted** | 70-question partner form (security, data retention, test access, three owner contacts, support commitments). Draft answers in section 7; blockers: reviewer sandbox account, security and incident contacts, retention and hosting-region facts |
| 29 | Launch MCP, MCP Pub | **Not found** | Searches on 9 Dec found no directory with either name; nothing to submit |
| 30 | PlugMCP, Socketlist, MCP Station, mcp.directory | Auto-ingest from the official registry | Not visible yet (some pages are JavaScript-rendered, so unverified). Glama and the registry itself list the server |
| 31 | Skipped, need account, terms or money | MCP Hunter, Stork.AI, Vibenate, MCP Marketplace, skills.sh listing, `gh skill publish`, MCPize (managed-hosting marketplace, GSA hosts itself) | Revisit only if the owner wants them |

## 0. Do these first

1. **Create the public repo** `goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`, push `main`, and set: About description `Remote MCP server for Gold Standard Analytics: quote, order and track lab testing, verify certificates of analysis.`; website `https://www.goldstandardanalytics.com/developers/docs`; topics `gemini-cli-extension` (required by the Gemini crawler), `mcp`, `mcp-server`, `model-context-protocol`, `remote-mcp-server`, `lab-testing`, `laboratory`, `certificate-of-analysis`, `coa`, `quality-control`, `openapi`.
2. **`glama.json`:** `maintainers` must be a real GitHub **user login** (it holds the placeholder `goldstandardanalytics`); edit and commit before claiming.
3. **Optional `repository.id`** in `server.json`: `gh api repos/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents --jq .id` (a string), then bump nothing else.
4. **Reduced-scope directory profile (separate session).** Wherever a listing below says "directory profile URL", paste the reduced-profile URL once it exists; until then the placeholder is `https://www.goldstandardanalytics.com/api/mcp`. Places it goes: the Anthropic connector form (Server URL); the Anthropic plugin bundle (`.mcp.json` in the submitted version: point it at the profile URL, which also makes it the default for everyone who installs the plugin; document the full-profile config in the README for developers); any ChatGPT package (decision pending, see the report's section I2); the Docker, Kilo, Raycast and Obot entries only if you want those users on the reduced set. The README paragraph between `<!-- directory-profile -->` markers and the "reduced profile" sentence in the directory description are only true once the profile ships: check or remove them first.
5. **Website side** (`site-files/README.md`): serve the server card, `ai-catalog.json`, `apis.json`; fill `info.contact` and `info.termsOfService` in the OpenAPI document; confirm the firewall bypass for `/api/mcp`, `/api/oauth/*`, `/.well-known/*`, the icons, Anthropic's `160.79.104.0/21` and the registry fetcher (`mcp-registry/1.0`); unauthenticated calls keep answering 401. **Do not probe production to test it.**
6. **Version:** `server.json` is 2.0.2 here; the website's `SERVER_VERSION` in `src/app/api/mcp/route.ts` and the kit's `VERSION` are 2.0.0. Bump them together or accept the mismatch, and regenerate the kit.
7. **Reviewer sandbox account** (kit `marketplace/README.md`, "Reviewer sandbox account"): email and password sign-in, no MFA or magic link, in-house reference samples in the Supplements category, low spend caps; hand credentials over only through each portal's reviewer field, never in git.
8. **Copy check:** nothing may say the connector "never charges a card". A saved-card charge exists behind `payments:charge`; the text in this repo says so.

## 1. Order of work

| # | Listing | Where | Needs | Effort |
| --- | --- | --- | --- | --- |
| 1 | Official MCP Registry, version 2.0.2 | `mcp-publisher` | Public repo; DNS key (done); §2.1 | 10 min |
| 2 | Glama claim + test profile | **Claimed** (ownership verified 9 Dec by DNS TXT `_glama-claim.goldstandardanalytics.com`) | https://glama.ai/mcp/connectors/com.goldstandardanalytics/lab-testing . Still to do: Admin > Test Profile with the reviewer sandbox account, so the hourly health check passes |
| 3 | GitHub MCP Registry (and VS Code gallery) | email | Registry entry with `repository` | 5 min |
| 4 | Anthropic connector, then plugin bundle | claude.ai/directory/manage | Paid plan; reduced profile; sandbox; firewall | 1–2 h |
| 5 | Grok Build marketplace + grok-build.directory | forms | Public repo | 20 min |
| 6 | Gemini CLI gallery (automatic) and Antigravity form | GitHub topic; Google form | Public repo + topic | 5 min |
| 7 | Docker MCP Catalog | PR | Fork of docker/mcp-registry | 30 min |
| 8 | punkpeye/awesome-remote-mcp-servers | PR | Glama listing + backlink on GSA site | 30 min |
| 9 | mcpservers.org (free) | form | none | 10 min |
| 10 | mcp.tc, API Tracker, APIs.io, APIs.guru | forms | `apis.json` live for APIs.io | 40 min |
| 11 | Cline issue; Raycast, Kilo, Obot PRs; Kiro form | GitHub; kiro.dev | Public repo | 1–2 h |
| 12 | Langdock email; Microsoft MCP Center comment; MCP Market, LobeHub, mcp.so | email, forms | Public repo | 40 min |
| 13 | Vercel Connect "Submit a Service" | Vercel dashboard | Vercel team permission | 30 min |
| 14 | Hold: ChatGPT plugin directory, WooCommerce.com Marketplace | n/a | Owner decision; see report sections I2, I3 | n/a |

Auto-listed once the registry entry exists (no action; claim where noted): Glama, mcp.directory (email to claim), MCPCentral, MCP Index, MCPfinder, findmcp.dev, API Tracker, MuleSoft Exchange, Speakeasy catalog; PulseMCP when it reopens; ClaudePluginHub and HOL discover public repos.

## 2. Packets

### 2.1 Official MCP Registry [A1]

`server.json` here is version 2.0.2 with `repository` (the renamed repository URL). From the repo root, on a single-user machine (the login passes the private key as an argument; Ed25519 needs OpenSSL 3, not macOS LibreSSL):

```bash
brew install mcp-publisher
mcp-publisher validate
mcp-publisher login dns --domain goldstandardanalytics.com --private-key "$GSA_REGISTRY_PRIVATE_KEY_HEX"
mcp-publisher publish
curl "https://registry.modelcontextprotocol.io/v0.1/servers?search=com.goldstandardanalytics"
```

The website repo's `scripts/publish-mcp-registry.sh login-dns` does the login step with the key it generated. Tokens expire about five minutes after issue. A published version is immutable; every change needs a new `version`. The 2.0.0 record stays in the registry's history.

### 2.2 GitHub MCP Registry [A3]

To `partnerships@github.com`, after 2.0.2 is live with `repository`:

> Subject: Please include com.goldstandardanalytics/lab-testing in the GitHub MCP Registry
>
> Hello, Gold Standard Analytics (an analytical testing laboratory in Houston) published its remote MCP server in the official MCP Registry as com.goldstandardanalytics/lab-testing (2.0.2, Streamable HTTP, OAuth 2.1 with PKCE, DCR and CIMD). Source and install configs: https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents. Docs: https://www.goldstandardanalytics.com/developers/docs/use-with-ai. Could you add it to https://github.com/mcp so it appears in VS Code and Copilot? Contact: team@goldstandardanalytics.com. Thank you.

VS Code install link meanwhile: `vscode:mcp/install?%7B%22name%22%3A%22gold-standard-analytics%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwww.goldstandardanalytics.com%2Fapi%2Fmcp%22%7D`; after the gallery entry exists: `vscode:mcp/by-name/com.goldstandardanalytics/lab-testing`.

### 2.3 Glama [A2]

- Server claim (repo): https://glama.ai/mcp/servers, find the repo's page (it syncs hourly), Claim, with `glama.json` in the repo root. Re-run Claim after editing it.
- Hosted-connector claim (the registry entry): on the connector page click Claim; Glama gives a token `glama_claim_` + 32 characters. Serve it at `https://www.goldstandardanalytics.com/.well-known/glama.json` (or use the DNS challenge):

```json
{
  "$schema": "https://glama.ai/mcp/schemas/connector.json",
  "claim": "glama_claim_<paste the 32 characters from the claim panel>"
}
```

- Then Admin > Test Profile: add a sandbox API key or OAuth test account so the hourly health check (initialize + list tools) passes; without it an authenticated server is "unhealthy" and ranks lower. Keep the badge URL: both punkpeye lists require a Glama link.

### 2.4 Anthropic Connectors Directory [B1]

Portal https://claude.ai/directory/manage, Submit new, MCP connector (any paid Claude plan; Owner on Team or Enterprise). Contact for review questions: mcp-review@anthropic.com.

| Field | Value |
| --- | --- |
| Server URL | **directory profile URL** (placeholder `https://www.goldstandardanalytics.com/api/mcp`) |
| Server name (≤100) | `Gold Standard Analytics` |
| One-liner (≤200) | `Work with Gold Standard Analytics, a testing laboratory in Houston: browse tests and prices, get quotes, place and track orders, read results and verify certificates of analysis.` |
| Description (≤2,000) | the **directory profile** block in `submissions/listing-copy.md` |
| Categories (1–5) | the closest of Business, Data and analytics, Research (the list is only in the portal) |
| Documentation URL | `https://www.goldstandardanalytics.com/developers/docs/use-with-ai` |
| Privacy URL | `https://www.goldstandardanalytics.com/privacy` |
| Support contact | `team@goldstandardanalytics.com` |
| Icon | `assets/icon-512.png` (size rules are only in the portal) |
| Permanent slug | `gold-standard-analytics` |
| Use cases / example prompts (≥3) | prompts 1, 4, 5 in `submissions/listing-copy.md` |
| Company | the legal name that operates Gold Standard Analytics, as on the Terms |
| Authentication | Always required; OAuth; the server advertises CIMD (`client_id_metadata_document_supported: true`, `none` among token auth methods), DCR also works; no Anthropic-held client, no static headers |
| Data handling | own first-party API; personal health data: No; sponsored content: No |
| Test and launch | tested as a custom connector on claude.ai and with MCP Inspector; no credentials in the portal; reviewers get the sandbox account by email on request |
| Compliance acknowledgments (7) | read each in the portal before ticking; no tool on this profile moves money, takes card numbers, charges saved cards or refunds |

Test first the way reviewers will: claude.ai > Settings > Connectors > Add custom connector, paste the URL, Connect, sign in as the sandbox account, run three example prompts. Optional message to mcp-review@anthropic.com **before** submitting (recommended, to pre-clear the catalog categories and the payment tools):

> Subject: Gold Standard Analytics connector: pre-submission note
>
> We are about to submit https://goldstandardanalytics.com's remote MCP server (analytical laboratory testing: catalog, quotes, order tracking, certificate verification). The connection we are submitting uses a reduced permission set that omits saved-card charges, refunds and API-key management. The catalog names the materials the lab tests, including supplements, cosmetics and research materials; the lab sells testing, not those materials, and the tools give no dosing or usage advice. Every state-changing tool needs explicit confirmation and an idempotency key. Is there anything in this profile you would like changed before review? Contact: team@goldstandardanalytics.com.

### 2.5 Anthropic plugin bundle [B2]

Same portal, Plugin bundle, GitHub repo `goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents` (public before it goes live; ≤10 submissions per 24 hours per org). It validates `.claude-plugin/plugin.json`, a README of at least 40 words, a license, https MCP URLs, no credentials in headers, no `.mcpb`. Run before submitting: `claude plugin validate . --strict`. Point `.mcp.json` at the directory profile URL first (§0.4). Submit the MCP connector (§2.4) too and pair the two listings. Listing fields come from `plugin.json` (`displayName`, `description`, `homepage`, `documentationUrl`, `supportUrl`, `privacyPolicyUrl`, `termsOfServiceUrl`, `icon`). To distribute with no review, users can run `claude plugin marketplace add goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`.

### 2.6 Grok Build (formerly Cursor) marketplace [A10]

- Official marketplace form: https://grok.com/marketplace/submit-a-plugin. Fields: name `Gold Standard Analytics`; work email `team@goldstandardanalytics.com`; organization `Gold Standard Analytics` and handle `goldstandardanalytics`; **MCP server URL or public GitHub repository**: `https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`; logo URL: `https://raw.githubusercontent.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents/main/assets/icon-512.png`; how to test: `Add the server URL, sign in with a Gold Standard Analytics account (a sandbox login is available from team@goldstandardanalytics.com on request) and run: What tests does Gold Standard Analytics offer for a dietary supplement, and what does each cost?`; target Cursor (Grok Bot is marked "coming soon"). Publisher Terms say plugins must be free to users and may be rejected without reasons: the connector is free to install; paid services are ordered on GSA's invoice page (fit unverified).
- Community directory: https://grok-build.directory/plugins/new (sign in with X, GitHub or Google); repo URL as above.
- The repo carries the Agent Plugins route (root `plugin.json`, `mcp.json`, `skills/`), which Grok Build treats as a valid plugin; there is no `.cursor-plugin/` on purpose. Requires a `LICENSE` (present, MIT) and a README.

### 2.7 Gemini CLI and Antigravity [B6]

- Gemini CLI gallery: nothing to submit. The crawler reads public repos with the topic `gemini-cli-extension` and a root `gemini-extension.json`; allow 24–48 hours. Check indexing: `gh api 'search/code?q=repo:goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents+filename:gemini-extension.json'`. If you ever use GitHub Releases, the manifest `version` must equal the release tag. Install: `gemini extensions install https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`.
- Antigravity Marketplace is partner-curated: interest form https://forms.gle/2EX5RFYPoJe1UgxR9 (needs `displayName`, `description`, `version`, `logo` ≥128 px square, ≤3 `suggestedPrompts`, `author`, a README; validate with `agy plugin validate --strict ./`).

### 2.8 Docker MCP Catalog [A11]

Fork https://github.com/docker/mcp-registry; copy `submissions/docker/servers/gold-standard-analytics/` to `servers/gold-standard-analytics/` (three files); run `task validate -- --name gold-standard-analytics`, `task catalog -- gold-standard-analytics`, `docker mcp catalog import $PWD/catalogs/gold-standard-analytics/catalog.yaml`, `docker mcp server enable gold-standard-analytics`, `docker mcp oauth authorize gold-standard-analytics`; open the PR from the fork (squash on approval; listing within about 24 hours). Share test credentials through https://forms.gle/6Lw3nsvu2d6nFg8e6. Title: `Add Gold Standard Analytics (remote, OAuth)`. Body: `Remote Streamable HTTP server for Gold Standard Analytics (analytical lab testing: catalog, quotes, order tracking, certificate verification). OAuth 2.1 with PKCE, DCR and CIMD. Docs: https://www.goldstandardanalytics.com/developers/docs/use-with-ai. Repo (MIT): https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents. Test credentials sent through the form.` Whether Docker's OAuth broker accepts a custom provider is unverified; the API-key variant (header `Authorization: Bearer ${VAR}` with `config.secrets`) is the fallback.

### 2.9 punkpeye/awesome-remote-mcp-servers [A14, E2]

Prerequisites: a Glama listing for GSA, a link back to it **from the GSA website** (not only the README), and a star on the repo. Fork, edit the README under the closest section (Science & Research or Business), copy the exact three-line format, badge and auth marker (🔐 for OAuth) from the neighbouring entries in `CONTRIBUTING.md`, and open the PR. Draft values: name `Gold Standard Analytics`; endpoint `https://www.goldstandardanalytics.com/api/mcp`; description (≤120) `Quote, order and track analytical lab testing, read results and verify certificates of analysis.` The main `punkpeye/awesome-mcp-servers` list refuses remote-only servers.

### 2.10 mcpservers.org [A8]

Free form https://mcpservers.org/submit (review within 2 weeks; Premium $39 is not needed). Name `Gold Standard Analytics`; category Business (or Other); description `Quote, order and track analytical lab testing, read results and verify certificates of analysis.`; URL `https://www.goldstandardanalytics.com/developers/docs/use-with-ai`; Official MCP Registry name `com.goldstandardanalytics/lab-testing`; tick "supports remote connections"; email `team@goldstandardanalytics.com`.

### 2.11 Quick directories [E1, G]

- **mcp.tc** https://mcp.tc: paste `https://www.goldstandardanalytics.com/api/mcp` (no account).
- **API Tracker** https://apitracker.io/submit: type API and again type MCP server; name `Gold Standard Analytics`; URL `https://www.goldstandardanalytics.com/developers/docs`; description as the one-liner; GitHub repo URL for import; add maintainer evidence (a link from the docs to the listing) to earn the "Official" tag.
- **APIs.io** https://apis.io/add/ (or info@apis.io): name `Gold Standard Analytics`; email `team@goldstandardanalytics.com`; APIs.json URL `https://www.goldstandardanalytics.com/.well-known/apis.json` (live first); docs `https://www.goldstandardanalytics.com/developers/docs`; notes `OpenAPI 3.1 at https://www.goldstandardanalytics.com/api/v1/openapi.json; MCP server at https://www.goldstandardanalytics.com/api/mcp (Streamable HTTP, OAuth 2.1); llms.txt at https://www.goldstandardanalytics.com/llms.txt`.
- **APIs.guru** https://apis.guru/add-api/: definition URL `https://www.goldstandardanalytics.com/api/v1/openapi.json`; name `Gold Standard Analytics Agent API`; category Business or Science; official (not third party). Whether 3.1 is accepted is unverified.
- **mcp.so** https://mcp.so/submit?type=remote-server: endpoint URL and name (the free path is unconfirmed; the $39 option publishes immediately and is optional).

### 2.12 Cline, Raycast, Kilo, Kiro, Obot [A11, A12]

- **Cline:** open an issue from the `mcp-server-submission.yml` template at https://github.com/cline/mcp-marketplace. Repo URL `https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`; logo `assets/icon-400.png` (400x400 PNG); reason `Official remote MCP server of an analytical testing laboratory: catalog, quotes, order tracking and certificate verification; OAuth 2.1; no local install.` Tick both boxes only after testing an install from the README or `llms-install.md` alone. Cline's remote config needs `"type": "streamableHttp"` (in `llms-install.md` and `examples/cline_mcp_settings.json`).
- **Raycast:** PR to https://github.com/raycast/extensions adding `submissions/raycast/entry.ts` to `OFFICIAL_ENTRIES` in `extensions/model-context-protocol-registry/src/registries/builtin/entries.ts`, plus the changelog line in `submissions/raycast/CHANGELOG-line.md` on top of that extension's `CHANGELOG.md`; run `npm test` and `ray lint`.
- **Kilo:** PR to https://github.com/Kilo-Org/kilo-marketplace adding `submissions/kilo/mcps/gold-standard-analytics/MCP.yaml` as `mcps/gold-standard-analytics/MCP.yaml`; from `bin/`: `pnpm install`, `pnpm exec tsx generate-mcps-marketplace.ts`, `pnpm test`, `pnpm run typecheck:mcps`.
- **Kiro:** public repo form https://kiro.dev/powers/submit/ (repo URL, name `Gold Standard Analytics`, email `team@goldstandardanalytics.com`, use case `Lab testing and certificates` (3–4 words), logo `assets/icon-512.png`). MCP-only route: https://kiro.dev/registry/submit/?type=mcp with install link `https://kiro.dev/launch/mcp/add?name=gold-standard-analytics&config=%7B%22url%22%3A%22https%3A%2F%2Fwww.goldstandardanalytics.com%2Fapi%2Fmcp%22%7D`.
- **Obot:** PR to https://github.com/obot-platform/mcp-catalog adding `submissions/obot/remotes/gold-standard-analytics.yaml` as `remotes/gold-standard-analytics.yaml`; validate with `obot mcp validate-catalog-yaml --require-entry-key .` and `git diff --check`.

### 2.13 Langdock and Microsoft [E1, E4, B7]

> To support@langdock.com. Subject: MCP directory listing request: Gold Standard Analytics. Hello, Gold Standard Analytics is an analytical testing laboratory in Houston. Our remote MCP server (https://www.goldstandardanalytics.com/api/mcp, Streamable HTTP, OAuth 2.1 with PKCE, DCR and CIMD) is in the official MCP Registry as com.goldstandardanalytics/lab-testing. We would like to be listed in your MCP directory. Docs: https://www.goldstandardanalytics.com/developers/docs/use-with-ai. We can provide a test account without 2FA on request. Contact: team@goldstandardanalytics.com.

Microsoft MCP Center: comment on issue #4 at https://github.com/Azure/mcp-center with the same facts (remote, OAuth 2.1, repo link, docs link, contact). Copilot Studio certification (intake form linked from https://learn.microsoft.com/microsoft-copilot-studio/mcp-certification) needs a Partner Center verified publisher; ask about PKCE support in the intake (the FAQ says it is not supported today). Later.

### 2.14 Smaller listings [A5, A7, A9, E1]

- **MCP Market** https://mcpmarket.com/submit (tab Remote MCP or MCP Server): the repo URL; free review time unstated ($29 for 24-hour listing is optional); form fields unverified.
- **LobeHub** https://lobehub.com/mcp: "Publish" is login-gated; steps unverified.
- **mcp.directory** https://mcp.directory/submit takes a GitHub repo URL; servers found from the registry can be claimed by email.
- **ClaudePluginHub, HOL Plugins:** discover public repos with `.claude-plugin/plugin.json`; HOL asks you to connect GitHub and list the repo.

### 2.15 Vercel Connect [D1]

Vercel dashboard > Connect > Browse Connectors > Submit a Service. Name `Gold Standard Analytics`; SVG icon optional; service info (one-liner); Targets: MCP server `https://www.goldstandardanalytics.com/api/mcp`; Connection methods: OAuth (test connector must pass and retrieve a token; redirect `https://connect.vercel.com/callback` is accepted via DCR/CIMD) and optionally API key. Needs a Vercel team with permission to create connectors.

### 2.16 Not from this repo [report sections H, I]

WordPress.org plugin and npm packages (`@gold-standard-analytics/cli`, `@gold-standard-analytics/coa`, published 15 Dec 2026) are separate artifacts; the ChatGPT plugin directory and the WooCommerce.com Marketplace are on hold pending an owner decision: see the report's section I2 (two-plugin read-only profile, verification plugin first) and I3 (WordPress.org first, then a free integration listing under the Partnership Agreement with a trimmed build).

## 3. Emails to send (drafted; none sent)

All from team@goldstandardanalytics.com.

**1. To partnerships@github.com** (GitHub MCP Registry and the VS Code gallery)

> Subject: Please include com.goldstandardanalytics/lab-testing in the GitHub MCP Registry
>
> Hello,
>
> Gold Standard Analytics, an analytical testing laboratory in Houston, Texas, publishes a remote MCP server in the official MCP Registry as com.goldstandardanalytics/lab-testing (version 2.0.2, Streamable HTTP, OAuth 2.1 with PKCE, dynamic client registration and client ID metadata documents). The registry entry links its public repository: https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents (MIT; client configurations, a Claude plugin, Agent Skills). Documentation: https://www.goldstandardanalytics.com/developers/docs/use-with-ai
>
> Could you add it to https://github.com/mcp so it can be installed from VS Code and Copilot? We can provide a test account on request.
>
> Thank you,
> Gold Standard Analytics, team@goldstandardanalytics.com

**2. To support@langdock.com** (Langdock MCP directory)

> Subject: MCP directory listing request: Gold Standard Analytics
>
> Hello,
>
> Gold Standard Analytics is an analytical testing laboratory in Houston, Texas. Our official remote MCP server (https://www.goldstandardanalytics.com/api/mcp; Streamable HTTP; OAuth 2.1 with PKCE, DCR and CIMD) is published in the official MCP Registry as com.goldstandardanalytics/lab-testing. We would like to be listed in the Langdock MCP directory.
>
> Documentation: https://www.goldstandardanalytics.com/developers/docs/use-with-ai . Repository: https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents . We can provide a test account without two-factor authentication on request.
>
> Thank you,
> Gold Standard Analytics, team@goldstandardanalytics.com

**3. To hello@mcp.directory** (claim the registry-sourced listing for a verified badge)

> Subject: Claim request: com.goldstandardanalytics/lab-testing
>
> Hello,
>
> We are the publisher of the MCP server com.goldstandardanalytics/lab-testing (official MCP Registry, version 2.0.2), which your directory may already list from the registry. We would like to claim the listing and get the verified badge. Domain: goldstandardanalytics.com (the registry namespace is verified by DNS). Repository: https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents . Contact: team@goldstandardanalytics.com
>
> Thank you,
> Gold Standard Analytics

**4. Optional, to mcp-review@anthropic.com, before the Anthropic submission**: the text in section 2.4.


## 3b. Drafted correction emails (repository URL), not sent

The repository was renamed after these two were submitted. GitHub redirects the old path, so nothing breaks; send these only if you want the listings to show the new URL. mcp.tc shows no repository URL, and the APIs.guru issue and the grok-build.directory entry (locked to its GitHub import) keep the old one behind the redirect.

**To apitracker@apideck.com** (submission reference 5fdf6b811f6b46ba2ed43ac2, not yet published; the Update profile route needs a published profile URL):

> Subject: Repository URL correction for MCP server submission 5fdf6b811f6b46ba2ed43ac2
>
> Hello, our MCP server submission (Gold Standard Analytics, endpoint https://www.goldstandardanalytics.com/api/mcp) lists the repository https://github.com/goldstandardanalytics/lab-testing-mcp . The repository was renamed; please use https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents . Contact: team@goldstandardanalytics.com. Thank you, Gold Standard Analytics

**To contact@mcpservers.org** (pending review, no edit route):

> Subject: Repository URL correction for the Gold Standard Analytics submission
>
> Hello, we submitted Gold Standard Analytics (remote MCP server, https://www.goldstandardanalytics.com/api/mcp) on the free plan with the repository link https://github.com/goldstandardanalytics/lab-testing-mcp . The repository was renamed; please use https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents . Thank you, Gold Standard Analytics (team@goldstandardanalytics.com)

**To info@apis.io** (alternative to the CAPTCHA form; one real company per submission):

> Subject: Add Gold Standard Analytics (Agent API and MCP server)
>
> Hello, please list Gold Standard Analytics, an analytical testing laboratory in Houston, TX. Website https://www.goldstandardanalytics.com ; APIs.json https://www.goldstandardanalytics.com/apis.json ; documentation https://www.goldstandardanalytics.com/developers/docs . OpenAPI 3.1: https://www.goldstandardanalytics.com/api/v1/openapi.json . Remote MCP server (Streamable HTTP, OAuth 2.1 or API key): https://www.goldstandardanalytics.com/api/mcp ; server card https://www.goldstandardanalytics.com/.well-known/mcp/server-card.json ; llms.txt https://www.goldstandardanalytics.com/llms.txt . Source: https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents . Contact team@goldstandardanalytics.com. Thank you, Gold Standard Analytics

## 4. Draft issue body for Cline (after a real install test in Cline)

Title: `[Server Submission]: Gold Standard Analytics`. GitHub Repository URL: `https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents`. Logo: `https://raw.githubusercontent.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents/main/assets/icon-400.png` (400x400 PNG). Tick both checkboxes only after Cline has installed it from `llms-install.md` alone. Additional information: `Official remote MCP server of Gold Standard Analytics, an analytical testing laboratory in Houston: catalog, quotes, order tracking and certificate verification. Streamable HTTP with OAuth 2.1 (PKCE); an API key is the alternative. No local install.`

## 5. Owner actions (from the first submission pass)

1. **Site (agent-platform session):** serve the Glama claim JSON at `https://www.goldstandardanalytics.com/api/mcp/.well-known/glama.json` (token in the owner notes), then click "Check endpoint file" in the open Glama tab; add Admin > Test Profile credentials.
2. **Click through the filled forms in the open Chrome tabs:** Grok marketplace (after testing in Cursor), Kiro (publisher terms), ClawHub (tick the MIT-0 rights box, Publish selected). Antigravity is already submitted. Click the verification link in team@'s inbox for API Tracker.
3. **LobeHub:** run the four `market-cli` commands under item 11 (needs Node 22+ and a sign-in).
4. **Send the three emails** in section 3 (after reviewing them).
5. **Watch the four PRs and the APIs.guru issue** for maintainer comments; Docker CI needs a maintainer to approve the first run; Docker may ask for test credentials through https://forms.gle/6Lw3nsvu2d6nFg8e6 (never in the PR).
6. **Cline:** test an install in Cline, then file the issue from section 4.
7. **Later:** awesome-remote-mcp-servers (after the Glama claim and a Glama link on the GSA website), APIs.io (after `apis.json` is live), Anthropic and the plugin bundle (after the reduced profile), the API-type listing on API Tracker, and a `SECURITY.md` or `security.txt` (Docker's template asks for a security contact).

## 6. Anthropic and OpenAI: where each form stands (9 Dec, after #352 went live)

PR #352 is live: `/api/mcp/claude` and `/api/mcp/chatgpt` answer, the server cards, `ai-catalog.json`, `apis.json`, the protected-resource metadata for the Claude edition and `/developers/docs/directory-connectors` all return 200. Source text for the answers: `marketplace/anthropic/SUBMISSION.md` and `marketplace/openai/SUBMISSION.md` in PR #352.

**Anthropic** (`claude.ai/directory/manage` > Submit new > MCP connector, seven steps). Filled in the open tab, nothing submitted:
1. Source: Claude edition connected (28 tools, 1 resource), "Required when the server asks", OAuth with Client ID Metadata Document.
2. Content: tool review, nothing flagged (25 read-only, 3 write).
3. Listing: name, 173-character one-liner, 1,623-character description, categories Data & Analytics and Commerce & Shopping (the portal list has no Business or Research; Health & Life Sciences was left off on purpose, change if wanted), docs, support `team@goldstandardanalytics.com`, privacy.
4. Test & launch: three use cases with prompts, prerequisites, "Read and write". **Left unticked: "I have run every tool via MCP Inspector or as a custom connector in Claude" (optional attestation; only someone who did that should tick it).**
5. Data handling: we own the API; personal health data No; sponsored content No.
6. Compliance: company `Gold Standard Analytics LLC`, website, contact Jacob Birsinger and `team@goldstandardanalytics.com` (replaced the prefilled `info@chainhaven.co`), reviewer notes. **Left for the owner: the seven policy acknowledgements** (developer guidelines read; first-party APIs; no money, crypto or financial-asset transfer; no AI-generated images, video or audio; tool descriptions free of instructions to models; no conversation data beyond function; public docs live by publish date) and step 7, Review and submit.
- **Reviewer account:** reviewers ask for a test account during Verified review; the owner creates the sandbox account (password) and its customer id goes into `AGENT_SANDBOX_CUSTOMER_IDS` in Vercel. The form's notes say reviewers get it by email.
- If the tab was closed, the draft is gone; redo it from the table above (about ten minutes). The connector stays in Claude Settings > Connectors until removed.

**OpenAI** (`platform.openai.com/plugins`, Personal org). **Blocked: "You need a verified developer identity before you can create or upload a plugin."** Only the owner can do identity verification (individual or business). After that: upload the package ZIP (built from `main`: `plugin.json`, `mcp.json`, two assets, two skills; kept in the session scratchpad, rebuild with the zip command in PR #352's `marketplace/openai/SUBMISSION.md`), copy the domain-challenge token from the submission into `OPENAI_APPS_CHALLENGE_TOKEN` in Vercel and redeploy, fix scan findings, add the reviewer account and notes, a walkthrough video of the five test cases, and release notes. Policy risk stays high (regulated drugs, services-as-commerce): decide before submitting.

## 7. Perplexity connector form: draft answers (not submitted)

https://pplx.ai/connector-form-submission (Google Form, eight pages, about 70 questions, no passwords or tokens allowed in it; "we'll email you if your requested connector goes live"). It asks for security, retention and support commitments that the owner must confirm, so it was not filled in. Answers ready from known facts:

| Field | Answer |
| --- | --- |
| Company / legal entity / website / HQ | Gold Standard Analytics / Gold Standard Analytics LLC / https://www.goldstandardanalytics.com / United States (Houston, TX) |
| Stage | Private, 1 to 50 employees (confirm) |
| Primary users | Peptide and supplement brands, labs, compounding pharmacies, researchers ordering analytical testing |
| Production MCP endpoint | https://www.goldstandardanalytics.com/api/mcp (Streamable HTTP; reduced Claude and ChatGPT editions at /api/mcp/claude and /api/mcp/chatgpt after PR #352) |
| Docs | https://www.goldstandardanalytics.com/developers/docs/use-with-ai ; repo https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents |
| Authentication | OAuth 2.1, PKCE S256, dynamic client registration and client-ID metadata documents; API key (`gsa_live_...`) as an alternative; authorization URL https://www.goldstandardanalytics.com/oauth/authorize |
| Endpoint model | Universal endpoint |
| Tools | 120 tools on the full endpoint (78 read-only, 42 that change data, 6 destructive); the directory editions are smaller subsets |
| Data categories | Account and order data (names, email, addresses), certificate-of-analysis results; no payment card numbers; no health data about people |
| Privacy / terms / support | https://www.goldstandardanalytics.com/privacy ; https://www.goldstandardanalytics.com/terms ; team@goldstandardanalytics.com (no phone, by rule) |
| Catalog name and description | Gold Standard Analytics; the one-liner and description in `submissions/listing-copy.md` |
| Brand assets | `assets/` (512, 400, 256 px; light and dark marks) |
| **Owner must supply** | MCP protocol version implemented; rate limits and retry guidance; versioning and deprecation policy; data retention, deletion and hosting regions; security certifications (none claimed here); sandbox test access (the reviewer account, through the form's secure method, not in text); technical, OAuth, security, business and support contact names; incident-response commitment; the attestations ("authorized to submit", "information is accurate") |
