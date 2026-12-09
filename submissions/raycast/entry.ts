// Add inside OFFICIAL_ENTRIES in
// extensions/model-context-protocol-registry/src/registries/builtin/entries.ts
// (raycast/extensions). Keep title, description and homepage in this order, single-line.
{
  name: "gold-standard-analytics",
  title: "Gold Standard Analytics",
  description: "Quote, order and track analytical lab testing, read results and verify certificates of analysis. Official server run by Gold Standard Analytics. Hosted Streamable HTTP server at https://www.goldstandardanalytics.com/api/mcp with OAuth sign-in; an mcp-remote fallback is configured for other clients.",
  icon: "https://www.goldstandardanalytics.com/assets/icon-512.png",
  homepage: "https://www.goldstandardanalytics.com/developers/docs/use-with-ai",
  configuration: {
    command: "npx",
    args: ["-y", "mcp-remote@0.18.1", "https://www.goldstandardanalytics.com/api/mcp"],
  },
  remoteUrl: "https://www.goldstandardanalytics.com/api/mcp",
},
