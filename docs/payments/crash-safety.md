---
title: Crash safety
description: Never let a payer act on a transaction you cannot later name, applied twice.
status: partial
sources:
  - docs/flows/crash-safety.md
skills:
  - vpay-reconciler
---

# Crash safety

A process can die at any instant. After the restart, can vpay still name the transaction the payer may have acted on? One sentence, applied twice:

> **Never let a payer act on a transaction you cannot later name.**

The shapes apply it at different moments. On a **push** rail the payer can act once the request leaves vpay, so the reference must be durable _before_ submit. On a **redirect** rail the payer can act only once they hold a URL, so the rail's token must be durable _before_ the redirect. A push rail that names the payment by **its own** reference, as Notch Pay does, needs two calls with a commit between them. Agents load [vpay-reconciler](skill:vpay-reconciler).

- Push rails: [persist before submit](/payments/crash-safety-push), [the job](/payments/crash-safety-job)
- [Recovering a `submitting` charge](/payments/crash-safety-recovery), [one charge per intent](/payments/crash-safety-one-charge)
- [Two-step rails](/payments/crash-safety-two-step), [redirect rails](/payments/crash-safety-redirect)
- [Tests](/payments/crash-safety-tests), [status](/payments/crash-safety-status)
