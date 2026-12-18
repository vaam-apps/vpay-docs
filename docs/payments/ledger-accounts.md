---
title: Ledger accounts and the sign convention
description: Three accounts, and a merchant carried only by merchant_payable.
status: built
sources:
  - docs/flows/ledger.md
skills:
  - vpay-data-layer
---

# Ledger accounts and the sign convention

Part of [Ledger](/payments/ledger). `balance(account) = SUM(credit) - SUM(debit)`. `merchant_payable` is credit-normal: a positive balance is money the merchant has received.

- `payer_clearing`: vpay's, pooled across tenants. No merchant.
- `merchant_payable`: one per merchant. **Carries `merchant_id`.**
- `platform_fee_revenue`: vpay's. No merchant.

The merchant is a payload on the account kind, `AccountKind::MerchantPayable { merchant_id }`, not a free-floating field. The table mirrors it with a CHECK: an entry names a merchant **if and only if** its account is `merchant_payable`. A clearing entry cannot carry a merchant, and a payable entry cannot omit one.
