---
title: Errors
description: Every error is classified exactly once, and every boundary derives from that.
status: built
sources:
  - docs/flows/errors.md
  - docs/adr/0011-error-modelling.md
skills:
  - vpay-conventions
---

# Errors

A payment system must branch on errors the same way whether they surface through an HTTP request, a background job or a process exiting at boot: retry a rail timeout, never retry a rejected charge, page someone for a bug. vpay does it with one rule and one table. Agents load [vpay-conventions](skill:vpay-conventions).

> **Every error is classified exactly once, by the crate that raises it, and every boundary (HTTP envelope, worker retry, process exit code, log line) is derived from that classification, never re-decided.**

So two errors of one kind always get the same status, retry policy and severity, whichever handler or job they surface through ([ADR-0011](vpay:docs/adr/0011-error-modelling.md)).

- [The envelope a merchant receives](/payments/errors-envelope)
- [The Category table](/payments/errors-category), [its codes](/payments/errors-codes)
- [How an error is classified](/payments/errors-classified), [leaf cases](/payments/errors-leaves)
- [What can go wrong](/payments/errors-problems), [status](/payments/errors-status)
