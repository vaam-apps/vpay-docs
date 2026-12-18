---
title: "Invoices: numbers without holes"
description: How an invoice number is built and why a rolled-back finalize burns none.
status: built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# Numbers without holes

Part of [Invoices](/api/invoices).

A number is `{prefix}-{000001}`: an eight-character random prefix per merchant from Crockford's upper-case alphabet (no `I`, `L`, `O` or `U` to misread off a receipt), then that merchant's own 1-based sequence.

The sequence is an ordinary table row, not a Postgres `SEQUENCE`, so a finalize that rolls back burns no number. A tax authority reads a missing invoice number as a destroyed document.

Two concurrent finalizes take consecutive numbers.
