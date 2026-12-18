---
title: The MTN sandbox testing of 2026-09-15
description: Over seven payments succeeded, and the first recorded one.
status: partial
sources:
  - docs/status/verification/2026-09-15.md
  - docs/runbooks/live-sandbox-test.md
skills:
  - vpay-mtn-momo
---

# The sandbox testing of 2026-09-15 {#the-sandbox-run-of-2026-09-15}

Part of [MTN MoMo](/rails/mtn-momo). Over seven payments succeeded. Valantine Suh (@Valsuh45), who performed the tests, confirmed that count on 2026-10-20. That corrects the testing record, not a new run: vpay's record first reported one payment, and until later that day also named the maintainer as the tester.

**The first recorded payment.** Using the `live` profile (`deployment.livemode: false`, on `localhost`), a EUR `mtn_momo` PaymentIntent (`pi_xxd2xj1e914e16c6m63gezag`) was created, confirmed with MTN's stock sandbox test MSISDN `46733123454`, and reached `succeeded` about a minute later, when the worker's `GET /collection/v1_0/requesttopay/{ref}` observed settlement. That documented session took three runs: the first two found the two halves of the token-grant bug ([token](/rails/mtn-momo-token)), which WireMock could not see because its stub accepted what the adapter sent; the third settled. Three attempts are not the total tested that day.

More: [reproducing it](/rails/mtn-momo-sandbox-reproduce).
More: [proven and not proven](/rails/mtn-momo-sandbox-proven), [environments](/rails/mtn-momo-environments).
