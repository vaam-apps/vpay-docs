---
title: "Rust SDK: the demo that drives it"
description: What examples/merchant-demo does in six steps, and why steps 2 and 3 hold.
status: built
sources:
  - examples/merchant-demo
  - docs/runbooks/demo.md
skills:
  - vpay-sdks
---

# The demo that drives it: `examples/merchant-demo`

Part of [Rust SDK](/sdks/rust).

`just demo` boots the compose stack and runs this program, which signs every request with the SDK and exits `0` only if all six steps behave as expected.

![The six steps of merchant-demo, from a signed read to account holders, every rail a WireMock stub](/images/sdks-rust-demo.svg){.diagram}

Steps 2 and 3 hold because the demo stack permits no merchant token. `just gen-demo-keys` writes `auth.methods: [keypair, hmac_webhooks, human_login]` into its overlay (`human_login` is the staff sign-in, not a way into `/v1`).

Against a deployment that leaves `auth.methods` out, and so also accepts tokens, those two steps fail and say so.

The six payments and their outcomes are on [the demo outcomes](/sdks/rust-demo-outcomes).
