# Tool reference

The server exposes 120 tools (78 read-only, 42 that change something, 6 destructive). Names are `gsa.<area>.<action>`. Which tools a connection sees depends on the permissions (scopes) it was granted: `tools/list` hides every tool whose scopes the caller's token lacks. Every tool carries a title, a model description and explicit `readOnlyHint`, `destructiveHint`, `idempotentHint` and `openWorldHint` annotations. Full input and output schemas: [developers/docs/reference](https://www.goldstandardanalytics.com/developers/docs) and the [OpenAPI document](https://www.goldstandardanalytics.com/api/v1/openapi.json).

Tools that change something need the user's explicit approval (`confirm: true`) and carry an idempotency key, so a retry never acts twice (a few account and support actions treat the key as optional). Destructive tools and the saved-card charge also need a typed confirmation phrase. Card payments, refunds and key management are described under [Safety](../README.md#safety).


## Catalog (3)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.catalog.list` | List laboratory tests and prices | read | `catalog:read` |
| `gsa.catalog.get` | Read one catalog item | read | `catalog:read` |
| `gsa.catalog.check_offering` | Check whether a test is offered | read | `catalog:read` |

## Quotes (4)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.quote.create` | Create a locked testing quote | write | `quotes:write` |
| `gsa.quote.get` | Read a previously created quote | read | `quotes:write` |
| `gsa.quote.shipping` | Price the inbound shipping label for a quote | read | `quotes:write` |
| `gsa.quote.list` | List your quotes | read | `quotes:write` |

## Orders (15)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.order.reorder` | Re-quote a previous order | write | `orders:read` + `quotes:write` |
| `gsa.order.create` | Place a laboratory testing order | write | `orders:write` |
| `gsa.order.list` | List testing orders | read | `orders:read` |
| `gsa.order.get` | Get testing order status and detail | read | `orders:read` |
| `gsa.order.raw_data.get` | Get released instrument files for an order | read | `raw_data:read` |
| `gsa.order.pickup.get` | Get door-pickup options for an order | read | `shipments:read` |
| `gsa.order.pickup.request` | Request a paid door pickup | write | `shipments:read` + `orders:write` |
| `gsa.order.eta` | Get stage-by-stage order progress | read | `orders:read` |
| `gsa.order.custody.get` | Get the chain-of-custody timeline for an order | read | `orders:read` |
| `gsa.order.addons.request` | Request add-on testing on a retained sample | write | `orders:read` + `support:write` |
| `gsa.order.cancel.request` | Request cancellation of an order | write | `orders:read` + `support:write` |
| `gsa.order.samples.get` | Get sample-level detail for an order | read | `orders:read` |
| `gsa.order.instrument_data.get` | Get structured instrument data for an order | read | `instruments:read` |
| `gsa.order.retest.request` | Request a retest | write | `orders:read` + `support:write` |
| `gsa.order.privacy.request` | Ask to make an order's certificates private | write | `orders:read` + `support:write` |

## Invoices (3)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.invoice.list` | List invoices | read | `invoices:read` |
| `gsa.invoice.get` | Get invoice metadata | read | `invoices:read` |
| `gsa.invoice.receipt.get` | Receipt for a paid invoice | read | `invoices:read` |

## Payments (12)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.payment.list` | List payments | read | `payments:read` |
| `gsa.payment.get` | Get invoice or payment status | read | `payments:read` |
| `gsa.payment.prepare` | Retry payment preparation | write | `payments:write` |
| `gsa.payment.usdc.submit` | Submit an Ethereum USDC transaction | write | `payments:write` |
| `gsa.payment.pay_options` | Ways to pay an invoice | read | `invoices:read` |
| `gsa.payment.cards.list` | List saved cards | read | `payments:read` |
| `gsa.payment.saved_card.charge` | Pay an invoice with a saved card | write | `payments:charge` + `invoices:read` |
| `gsa.payment.crypto.options` | Crypto payment options | read | `payments:read` |
| `gsa.payment.crypto.create` | Pay an invoice in USDC | write | `payments:write` |
| `gsa.payment.crypto.get` | Read a USDC payment | read | `payments:read` |
| `gsa.payment.link` | Get an invoice's payment link | read | `payments:write` |
| `gsa.payment.methods.list` | List saved cards | read | `payments:read` |

## Shipping (3)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.shipment.list` | List order shipments | read | `shipments:read` |
| `gsa.shipment.get` | Get label, tracking, and carrier events | read | `shipments:read` |
| `gsa.shipment.label.download` | Get the order's inbound shipping label | read | `shipments:read` |

## Results (7)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.result.list` | List published laboratory results | read | `results:read` |
| `gsa.result.get` | Get a published COA and structured results | read | `results:read` |
| `gsa.result.download` | Get a signed COA PDF download URL | read | `results:read` |
| `gsa.result.analytes.list` | List per-analyte results for a published COA | read | `results:read` |
| `gsa.result.instrument_data.get` | Get structured instrument data for a published COA | read | `instruments:read` |
| `gsa.result.explain` | Explain a certificate's results | read | `results:read` |
| `gsa.result.access_link` | Open link to your certificate | write | `results:read` |

## Webhooks (9)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.webhook.list` | List webhook endpoints | read | `webhooks:read` |
| `gsa.webhook.create` | Create a signed webhook endpoint | write | `webhooks:write` |
| `gsa.webhook.rotate_secret` | Rotate a webhook signing secret | destructive | `webhooks:write` |
| `gsa.webhook.delete` | Delete a webhook endpoint | destructive | `webhooks:write` |
| `gsa.webhook.test` | Send a signed webhook test | write | `webhooks:write` |
| `gsa.webhook.update` | Update a webhook endpoint | write | `webhooks:write` |
| `gsa.webhook.deliveries.list` | List webhook deliveries | read | `webhooks:read` |
| `gsa.webhook.delivery.redeliver` | Redeliver a webhook event | write | `webhooks:write` |
| `gsa.webhook.events.list` | List webhook event types | read | `webhooks:read` |

## Certificate verification (4)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.coa.verify` | Verify a certificate of analysis | read | `catalog:read` |
| `gsa.coa.verify_batch` | Verify multiple certificates of analysis | read | `catalog:read` |
| `gsa.coa.verify_url` | Verify a certificate from a link or QR code | read | `catalog:read` |
| `gsa.coa.library.search` | Search the public certificate library | read | `catalog:read` |

## Support (4)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.support.create` | Open a support ticket | write | `support:write` |
| `gsa.support.list` | List this account's support tickets | read | `support:read` |
| `gsa.support.get` | Read a support ticket | read | `support:read` |
| `gsa.support.reply` | Reply on a support ticket | write | `support:write` |

## Notifications (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.notification.customer_coa.send` | Email a COA to an opted-in end customer from the GSA domain | write | `notifications:write` + `results:read` |

## Usage (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.usage.get` | Read key spend and quota usage | read | `catalog:read` |

## Account (4)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.account.status` | Read account and key readiness | read | `catalog:read` |
| `gsa.account.onboarding` | What is left before ordering | read | `catalog:read` |
| `gsa.account.profile.get` | Read the account profile | read | `account:read` |
| `gsa.account.profile.update` | Update the account profile | write | `account:write` |

## Instruments (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.instrument.list` | List laboratory instruments | read | `catalog:read` |

## Methods (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.method.list` | List validated laboratory methods | read | `catalog:read` |

## Exports (2)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.export.coas` | Export all published COAs | read | `results:read` |
| `gsa.export.instrument_results` | Export all instrument measurements | read | `instruments:read` |

## Quotes from staff (2)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.customer_quote.list` | List quotes from staff | read | `quotes:write` |
| `gsa.customer_quote.get` | Read a quote from staff | read | `quotes:write` |

## Addresses (3)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.address.list` | List addresses | read | `account:read` |
| `gsa.address.create` | Add an address | write | `account:write` |
| `gsa.address.delete` | Delete an address | destructive | `account:write` |

## Notification settings (2)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.notification_settings.get` | Read notification settings | read | `account:read` |
| `gsa.notification_settings.update` | Change notification settings | write | `account:write` |

## Certificate design (3)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.coa_style.templates.list` | List certificate designs | read | `account:read` |
| `gsa.coa_style.get` | Read your certificate design | read | `account:read` |
| `gsa.coa_style.update` | Change your certificate design | write | `account:write` |

## Feature requests (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.feature_request.create` | Suggest a test or feature | write | `support:write` |

## Custom quote requests (2)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.quote_request.create` | Request a custom quote | write | `quotes:write` + `support:write` |
| `gsa.quote_request.list` | List custom quote requests | read | `quotes:write` + `support:read` |

## Refunds (3)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.refund.request` | Request a refund | write | `orders:read` + `refunds:write` |
| `gsa.refund.list` | List refund requests | read | `refunds:read` |
| `gsa.refund.get` | Read a refund request | read | `refunds:read` |

## Reports (2)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.report.spend` | Spend report | read | `invoices:read` |
| `gsa.report.testing` | Testing report | read | `orders:read` + `results:read` |

## Connected stores (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.integration.list` | List connected stores | read | `directory:write` |

## Merchant directory (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.directory.listing.get` | Read your directory listing | read | `directory:write` |

## Merchant directory search (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.vendor.list` | Search the merchant directory | read | `catalog:read` |

## API keys (3)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.api_key.list` | List API keys | read | `keys:read` |
| `gsa.api_key.create` | Create an API key | write | `keys:write` |
| `gsa.api_key.revoke` | Revoke an API key | destructive | `keys:write` |

## Activity log (1)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.audit.list` | List agent activity | read | `keys:read` |

## Membership (6)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.membership.plans.list` | List membership plans | read | `catalog:read` |
| `gsa.membership.get` | Get your membership | read | `membership:read` |
| `gsa.membership.checkout_link` | Get a link to join the membership | write | `membership:write` |
| `gsa.membership.change_plan` | Change membership plan | write | `membership:write` |
| `gsa.membership.cancel` | Cancel membership | destructive | `membership:write` |
| `gsa.membership.resume` | Resume membership | write | `membership:write` |

## Group testing pools (8)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.pool.list_open` | List open group testing pools | read | `pools:read` |
| `gsa.pool.list_mine` | List your group testing pools | read | `pools:read` |
| `gsa.pool.get` | Get a group testing pool | read | `pools:read` |
| `gsa.pool.create` | Start a group testing pool | write | `pools:write` |
| `gsa.pool.join` | Join a group testing pool | write | `pools:write` |
| `gsa.pool.share_link` | Get a pool's invite link | read | `pools:read` |
| `gsa.pool.cancel` | Cancel a group testing pool | destructive | `pools:write` |
| `gsa.pool.results` | Get a pool's results | read | `pools:read` |

## Affiliates (7)

| Tool | What it does | Kind | Scopes |
| --- | --- | --- | --- |
| `gsa.affiliate.get` | Get your affiliate account | read | `affiliates:read` |
| `gsa.affiliate.join` | Join the affiliate program | write | `affiliates:write` |
| `gsa.affiliate.link.create` | Create an affiliate tracking link | write | `affiliates:write` |
| `gsa.affiliate.referrals.list` | List your referred customers | read | `affiliates:read` |
| `gsa.affiliate.commissions.list` | List your commissions | read | `affiliates:read` |
| `gsa.affiliate.payouts.list` | List your payouts and payout requests | read | `affiliates:read` |
| `gsa.affiliate.payout.request` | Request an affiliate payout | write | `affiliates:write` |
