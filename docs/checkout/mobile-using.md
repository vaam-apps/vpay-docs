---
title: "Mobile checkout: using it"
description: Create the session on your server, then open the sheet in the app.
status: partial
sources:
  - sdks/flutter/vpay_checkout_flutter
skills:
  - vpay-sdks
---

# Using it {#using-it}

Part of [Mobile checkout](/checkout/mobile). The merchant's server creates the session and returns its `url` to the app:

```jsonc
// your server's response to your app
{
  "url": "https://checkout.vpay.example/c/cs_abc123?key=pk_test_…#cs_abc123_secret_…",
}
```

The app opens the sheet:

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

`showVpayCheckoutSheetRoute` is the same thing as a full-screen route. Next: [the five results](/checkout/mobile-results).
