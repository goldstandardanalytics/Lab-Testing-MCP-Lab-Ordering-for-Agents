# Gold Standard Analytics for Claude

Gold Standard Analytics (GSA) is an independent analytical testing laboratory in Houston, Texas. Purity and identity testing runs in-house on HPLC and LC-MS. ISO/IEC 17025 accreditation through PJLA is in progress.

This plugin connects Claude to GSA's directory connector and adds three skills: ordering testing, tracking an order, and verifying a certificate of analysis (COA).

## What it can do

Without signing in:

- Browse the live test catalog with list prices and who performs each test.
- Check whether a test is offered and get a price estimate.
- Verify a GSA certificate of analysis by accession number, link or QR code.

Signed in with your GSA account (OAuth):

- Create server-priced quotes, or ask the lab about off-catalog work.
- Place an order from a quote you approve. GSA returns an invoice you pay on the website's invoice page, plus a shipping label for your samples (billed on the order) and packing steps.
- Track orders stage by stage, read published results and download certificates.

## Careful by design

- This connection never takes card numbers, charges a card, issues refunds or manages API keys.
- Every order needs your explicit approval, and a retry never acts twice.
- Certificates are private by default, and no tool can change or delete one.
- GSA promises no turnaround dates and gives no medical, dosing or usage advice.
- Some tests are run by partner laboratories; the catalog says which.

## Connector

The plugin uses `https://www.goldstandardanalytics.com/api/mcp/claude` (Streamable HTTP). Claude asks you to sign in the first time a tool needs your account.

Documentation: https://www.goldstandardanalytics.com/developers/docs/directory-connectors
Privacy: https://www.goldstandardanalytics.com/privacy
Terms: https://www.goldstandardanalytics.com/terms
Support: team@goldstandardanalytics.com
