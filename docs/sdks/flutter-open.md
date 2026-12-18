---
title: "Flutter checkout plugin: opening a checkout"
description: showVpayCheckoutSheet and the browser surface on each platform.
status: partial
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Opening a checkout

Part of [Flutter checkout plugin](/sdks/flutter).

From the package README:

```dart
import 'package:vpay_checkout_flutter/vpay_checkout_flutter.dart';

final VpayCheckoutResult result = await showVpayCheckoutSheet(
  context,
  sessionUrl: sessionUrl,
  baseUrl: 'https://api.vpay.example',
  publishableKey: 'pk_test_…',
  merchantName: 'Njangi Store',
);
```

A native bottom sheet rises over your app, confirms, and polls until the intent is terminal or the poll budget runs out. The fields it shows come from the server's rail spec, so it can render a rail it has never heard of.

A rail that needs the payer to authenticate on the rail's own site (Orange Money) hands off to the **payer's browser** and comes back; you do not choose that.

`showVpayCheckoutSheetRoute` is the same as a full-screen route. French is the default locale.

The in-app `WebView` was removed on 2026-09-16: inside the merchant app's process, a compromised app could have read what the payer typed. A browser runs in its own process and shows a real URL bar.

The surfaces: [browser surfaces](/sdks/flutter-surfaces).
