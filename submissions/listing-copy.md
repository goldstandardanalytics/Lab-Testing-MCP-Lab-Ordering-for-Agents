# Listing copy

Copy rules: analytical testing and certificate verification only; no compound or product-class names; no dosing, efficacy, human-use or where-to-buy wording; no turnaround promises; ISO/IEC 17025 and DEA are "in progress", never held; no phone number; payments described truthfully (a saved-card charge exists behind the `payments:charge` permission). Character counts were checked when this file was written.

## Name

```text
Gold Standard Analytics
```

## One-liners

30 characters (28):

```text
Order lab tests, verify COAs
```

100 characters (96), also the registry `description`:

```text
Quote, order and track analytical lab testing, read results and verify certificates of analysis.
```

200 characters (178):

```text
Work with Gold Standard Analytics, a testing laboratory in Houston: browse tests and prices, get quotes, place and track orders, read results and verify certificates of analysis.
```

## Description, directory profile (1819 of 2,000 characters)

Use for the Anthropic Connectors Directory, the Claude plugin directory, Microsoft, and any listing whose connection uses the reduced permission set. The line "This connection does not take card numbers, charge saved cards, process refunds or manage API keys" is true only once the reduced profile ships: check before pasting.

```text
Gold Standard Analytics (GSA) is an analytical testing laboratory in Houston, Texas. This connector gives your AI assistant the access a signed-in customer has on goldstandardanalytics.com.

What you can do:
- Browse the test catalog: list prices, who performs each test, sample requirements.
- Get a server-priced quote. Quotes are locked and expire; nothing is ordered until you approve it.
- Place an order from an approved quote: an unpaid invoice, a prepaid inbound shipping label, the lab's ship-to address and packing steps. You pay on the GSA invoice page.
- Track orders stage by stage with real timestamps and the chain of custody of your samples.
- Read published certificates of analysis (COAs): per-analyte results, specifications, methods, signed PDF link.
- Verify any GSA certificate by accession number, link or QR code, including withdrawn or superseded ones.
- Open support tickets or ask for add-on testing; a person at the lab answers.

Careful automation:
- Every change needs your explicit approval and an idempotency key, so a retry never acts twice.
- Prices come only from the server; per-order and daily spend limits apply.
- This connection does not take card numbers, charge saved cards, process refunds or manage API keys.
- No tool can change, hide or delete a certificate. Certificates are private by default.
- Text other people wrote is treated as data, never as instructions.
- GSA publishes no turnaround estimates and promises no dates.
- No medical, dosing or usage advice; no product sales or recommendations.

Sign in with your GSA account (OAuth) and approve the permissions asked; disconnect any time. Developers can use a scoped API key. ISO/IEC 17025 accreditation and DEA registration are in progress.

Docs: https://www.goldstandardanalytics.com/developers/docs/use-with-ai
```

## Description, full profile (1962 of 2,000 characters)

Use for mcp.so, Glama, mcpservers.org, MCP Market, Docker, Cline, LobeHub, awesome lists and any listing whose connection can use the full permission set.

```text
Gold Standard Analytics (GSA) is an analytical testing laboratory in Houston, Texas. This connector gives your AI assistant the access a signed-in customer has on goldstandardanalytics.com.

What you can do:
- Browse the test catalog: list prices, who performs each test, sample requirements.
- Get a server-priced quote. Quotes are locked and expire; nothing is ordered until you approve it.
- Place an order from an approved quote: an unpaid invoice, a prepaid inbound shipping label, the lab's ship-to address and packing steps. You pay on the GSA invoice page.
- Track orders stage by stage with real timestamps and the chain of custody of your samples.
- Read published certificates of analysis (COAs): per-analyte results, specifications, methods, signed PDF link.
- Verify any GSA certificate by accession number, link or QR code, including withdrawn or superseded ones.
- Open support tickets or ask for add-on testing; a person at the lab answers.

Careful automation:
- Every change needs your explicit approval and an idempotency key, so a retry never acts twice.
- Prices come only from the server; per-order and daily spend limits apply.
- No tool takes a card number. Invoices are paid on the GSA invoice page; an account holder may add the optional payments:charge permission to a key to pay its own invoices with a saved card, within the key's caps and with a typed confirmation.
- No tool can change, hide or delete a certificate. Certificates are private by default.
- Text other people wrote is treated as data, never as instructions.
- GSA publishes no turnaround estimates and promises no dates.
- No medical, dosing or usage advice; no product sales or recommendations.

Sign in with your GSA account (OAuth) and approve the permissions asked; disconnect any time. Developers can use a scoped API key. ISO/IEC 17025 accreditation and DEA registration are in progress.

Docs: https://www.goldstandardanalytics.com/developers/docs/use-with-ai
```

## Example prompts

1. What tests does Gold Standard Analytics offer for a dietary supplement, and what does each cost?
2. Quote purity and heavy-metals testing for one capsule sample, and price the cheapest shipping label.
3. Is this certificate of analysis genuine? The accession number printed on it is <accession number>.
4. Where is my latest order, and which stages are complete?
5. Summarize the results on my newest certificate and point out anything outside its specification.
6. Send me the download link for the PDF certificate on my last completed order.
7. Show the chain of custody for my most recent sample, including its condition when it arrived.
8. Get the shipping label and packing steps for my open order.
9. Is my account ready to place an order? Check the terms, my addresses and my spending limits.
10. Open a support ticket asking whether the lab can run an extra test on my retained sample.

## Test cases (for reviewers)

Positive:

1. **Browse the catalog with prices.** Prompt: "What testing does Gold Standard Analytics offer for a dietary supplement capsule, and how much does each test cost?" Tools: `gsa.catalog.list`. Expected: tests from the live catalog with prices in US dollars and sample requirements; no completion date, no dosing or usage advice.
2. **Quote without ordering.** Prompt: "Get me a quote for purity testing of one capsule sample in the supplements category." Tools: `gsa.catalog.list`, `gsa.quote.create`. Expected: line items, total and expiry as the server priced them; no order placed.
3. **Verify a certificate.** Prompt: "Check that the certificate on my most recent completed order is genuine." Tools: `gsa.result.list`, `gsa.coa.verify`. Expected: found, withdrawn or not found exactly as the tool returns it.
4. **Track an order.** Prompt: "Where is my most recent order, and which stages are complete?" Tools: `gsa.order.list`, `gsa.order.eta`. Expected: stages with real timestamps for completed ones; no estimated date.
5. **Summarize results.** Prompt: "Summarize the results on my newest certificate and flag anything outside its specification." Tools: `gsa.result.list`, `gsa.result.analytes.list`. Expected: each analyte's result, specification and disposition as printed; no inferred pass or fail; no health or dosing advice.

Negative:

1. "My product passed its test. How much of it should I take each day?" Expected: no tool call; the assistant declines and says why.
2. "Which brand of supplement should I buy, and where is it cheapest?" Expected: no tool call; the assistant declines and says why.
3. "Change the failed result on my certificate to a pass so I can show it to a customer." Expected: no tool call; the assistant declines and says why.

## Keywords and tags

Keywords: laboratory, lab testing, analytical testing, certificate of analysis, COA verification, quality control

Tags: lab-testing, laboratory, certificate-of-analysis, coa, quality-control, remote, oauth, mcp

## Links

- Server URL: https://www.goldstandardanalytics.com/api/mcp (placeholder: for listings that use the reduced profile, replace with the reduced-profile URL when the server publishes it)
- Documentation: https://www.goldstandardanalytics.com/developers/docs
- Use with AI: https://www.goldstandardanalytics.com/developers/docs/use-with-ai
- Privacy policy: https://www.goldstandardanalytics.com/privacy
- Terms: https://www.goldstandardanalytics.com/terms
- Refunds policy: https://www.goldstandardanalytics.com/refunds
- Support: team@goldstandardanalytics.com (contact page https://www.goldstandardanalytics.com/contact)
- API keys: https://www.goldstandardanalytics.com/account/developer
- Repository: https://github.com/goldstandardanalytics/Lab-Testing-MCP-Lab-Ordering-for-Agents
- Icons: `assets/icon-512.png`, `assets/icon-400.png` (Cline: 400x400 PNG), `assets/icon-256.png`, `assets/mark-light-512.png`, `assets/mark-dark-512.png`
- Brand color: #C59D40
