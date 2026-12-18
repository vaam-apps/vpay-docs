---
title: The attempt row
description: Recovery reads back a row written before the rail call, and marks it answered only when the rail took the submit.
status: partial
sources:
  - docs/flows/crash-safety.md
skills:
  - vpay-payments
---

# The attempt row

vpay writes an attempt row before it calls a rail, and recovery reads it back. An answered `submit` row on a `submitting` charge means "the rail took it".

- A submit the rail **declined** fails the charge first, then marks the row answered.
- A submit that ended in any other error, such as `Malformed`, leaves the row unanswered. The charge's fate is unknown, so the next poll must ask the rail.

The API's confirm and the worker's resubmit both follow that order.

Part of [crash safety in brief](/guide/concepts-crash-safety). Full page: [Crash safety](/payments/crash-safety).
