---
title: The shape of the port
description: Trait objects, Measured, and what every rail call inherits.
status: built
sources:
  - docs/reference/rails.md
skills:
  - vpay-provider-adapters
---

# The shape of the port

Part of [The provider port](/rails/provider-port). The HTTP layer holds adapters only as `Box<dyn ProviderAdapter>`, so a rail-name branch is structurally awkward outside an adapter crate. Every shipping adapter is wrapped in `vpay_provider::Measured`, a decorator that records `vpay_provider_requests_total` per port call.

![The ProviderAdapter trait](/images/rails-provider-port.svg){.diagram}

The trait has fourteen methods. The six network methods (`prepare`, `submit`, `query_status`, `refund`, `account_holder_name`, `ensure_callback_endpoint`) are `async` via `#[async_trait]`, since a native `async fn` is not dyn-safe. So is `verify_callback`, which reaches no rail today and is `async` for a future check that must fetch something, such as PayPal's certificate. `ProviderConfig` carries `base_url`, `callback_url`, `currency`, `settings`, `credentials` and two deadlines, `connect_timeout` and `request_timeout`, on the config rather than the HTTP client, because one `reqwest::Client` serves every rail.

## What every rail call inherits

All outbound rail traffic goes through `vpay_provider::http`, so every adapter shares the same refusals: redirects are returned, not followed; proxy environment variables are ignored; response bodies are capped at 256 KiB.

See [the operations](/rails/provider-port-operations), [path_segment](/rails/provider-port-path).
