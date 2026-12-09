# Client configurations

Every file points at `https://www.goldstandardanalytics.com/api/mcp`. OAuth is discovered from the server; an API key from Account > Developer API is the alternative (`gsa_live_…`). Keep keys in environment variables or the client's secret prompt, never in a file you commit.

| File | Client |
| --- | --- |
| `vscode-mcp.json`, `vscode-mcp.api-key.json` | VS Code (`.vscode/mcp.json`) |
| `cursor-mcp.json`, `cursor-mcp.api-key.json` | Cursor and Grok Build (`~/.cursor/mcp.json`) |
| `windsurf-mcp_config.json` | Windsurf / Devin Desktop MCP settings |
| `cline_mcp_settings.json` | Cline |
| `gemini-settings.json` | Gemini CLI (`~/.gemini/settings.json`), then `/mcp auth gold-standard-analytics` |
| `codex-config.toml` | Codex CLI and IDE extension |
| `stdio-bridge.json` | Clients that only speak stdio, through the published `mcp-remote` bridge |
