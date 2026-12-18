---
title: "Runbooks: which one do I need"
description: From what you see to the runbook.
status: partial
sources:
  - docs/runbooks/README.md
skills:
  - vpay-ops
---

# Which runbook do I need? {#which-runbook-do-i-need}

Part of [Runbooks](/operate/runbooks).

```mermaid
flowchart TD
  S{"What is happening?"}
  S -->|"an alert or an incident"| I{"What do you see?"}
  S -->|"a planned change"| P{"Which change?"}
  S -->|"running vpay on one machine"| L{"Against what?"}
  I -->|"VpayUnresolvedChargesRising"| UC["unresolved-charges"]
  I -->|"VpayProviderErrorRateHigh"| PE["provider-error-rate"]
  I -->|"VpayJobQueueBehind or VpayJobsDeadLettered"| WQ["worker-queue"]
  I -->|"VpayCallbackEndpointUnconfirmed"| CE["callback-endpoints"]
  I -->|"a webhook delivery exhausted"| WH["webhook-delivery-failures"]
  I -->|"exit 78: migration was previously applied but has been modified"| MG["migrations"]
  I -->|"a pod exits 78, 69 or 1 during a rollout"| DR["deploy-and-rollback"]
  I -->|"data loss or corruption"| RB["restore-from-backup"]
  P -->|"cut a release, verify a signature, pin a digest"| RL["release"]
  P -->|"helm upgrade or rollback"| DR
  P -->|"rotate the OAuth signing key"| SK["rotate-signing-key"]
  P -->|"rotate an MTN, Orange or Notch Pay credential, revoke a merchant"| RC["rotate-rail-credentials"]
  P -->|"rotate MERCHANT_WEBHOOK_SECRET"| WH
  L -->|"the whole stack on WireMock rails"| DM["demo"]
  L -->|"integrating the checkout page"| CO["checkout"]
  L -->|"MTN's real sandbox"| LS["live-sandbox-test"]
  L -->|"Notch Pay's real sandbox"| NP["notchpay-sandbox-test"]
```

The alert names are the rules in the chart's `PrometheusRule`; each rule's `runbook_url` points at its page. The rule set is off by default and every rule carries `provisional: "true"`. Since v0.11.0 `just test-alert-rules` renders the six rules and runs `promtool test rules` over a firing and a silent case for each, in CI's chart job; that tests the expressions against made-up series, not against anything vpay has emitted.
