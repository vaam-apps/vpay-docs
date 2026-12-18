---
title: Show the result in a Flutter app
description: Open a checkout session in a sheet and get a typed result once the PaymentIntent settles.
status: partial
sources:
  - sdks/nodejs/README.md
  - sdks/rust/src/resources.rs
  - docs/api/README.md
  - sdks/flutter/vpay_checkout_flutter/lib/src/sheet/checkout_sheet.dart
skills:
  - vpay-payments
  - vpay-sdks
---

# Show the result in a Flutter app

Part of [Accept a mobile money payment](/payments/accept-mobile-money).

Your server creates a checkout session and returns its `url`. The app opens it in a sheet and gets a typed result once the intent settles.

::: code-group Flutter

```dart [Dart]
final VpayCheckoutResult result = await showVpayCheckoutSheet(
  context,
  sessionUrl: sessionUrl, // from your server
  baseUrl: 'https://api.vpay.example',
  publishableKey: 'pk_test_...',
  merchantName: 'Njangi Store',
);
```

:::
