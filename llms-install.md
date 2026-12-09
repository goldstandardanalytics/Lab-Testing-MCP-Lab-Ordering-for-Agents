# Installing the Gold Standard Analytics MCP server

These steps are for an AI agent (Cline and similar) setting up the server for a user.

The server is remote; there is nothing to download, build or run locally.

- URL: `https://www.goldstandardanalytics.com/api/mcp`
- Transport: Streamable HTTP
- Authentication: OAuth 2.1 with PKCE, discovered from the server (the first request answers 401 with a `WWW-Authenticate` header pointing at the protected-resource metadata). An API key is the alternative.

## Steps

1. Add the server to the client's MCP settings under the name `gold-standard-analytics`, with the URL above and the Streamable HTTP transport. For Cline, in `cline_mcp_settings.json`:

   ```json
   {
     "mcpServers": {
       "gold-standard-analytics": {
         "type": "streamableHttp",
         "url": "https://www.goldstandardanalytics.com/api/mcp"
       }
     }
   }
   ```

2. Connect. The client opens the Gold Standard Analytics sign-in page in the browser; the user signs in and approves the permissions. Do not ask the user for their password yourself.
3. If the client cannot complete OAuth, ask the user to create an API key at https://www.goldstandardanalytics.com/account/developer (Account > Developer API) and add it as a header. The key is a secret: store it only in the client's settings, never in chat history or a repository.

   ```json
   "headers": { "Authorization": "Bearer <the user's gsa_live_ key>" }
   ```

4. Check the connection by listing tools: the names start with `gsa.` (for example `gsa.catalog.list` and `gsa.coa.verify`). Which tools appear depends on the permissions the user granted.

## Using it

- Prices come only from the server; never estimate one.
- Ask the user to approve every order, cancellation request or other change before calling the tool, and send `confirm: true` with a new idempotency key.
- Never ask for card numbers. The user pays on the Gold Standard Analytics invoice page; a saved-card charge tool exists only for connections that were granted the `payments:charge` permission, and needs the user's approval of the exact amount and the typed confirmation `PAY <reference>`.
- Gold Standard Analytics publishes no turnaround estimates; never promise a date.
- Give no medical, dosing or usage advice.

Documentation: https://www.goldstandardanalytics.com/developers/docs/use-with-ai
Support: team@goldstandardanalytics.com
