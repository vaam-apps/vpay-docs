---
title: "SDKs: the parity rule"
description: How ADR-0015 holds the two merchant SDKs to parity per capability, checked in both directions.
status: built
sources:
  - docs/sdks/parity.md
  - docs/adr/0015-sdk-parity.md
skills:
  - vpay-sdks
---

# The parity rule

Part of [SDKs](/sdks/).

The two merchant SDKs are independent implementations of one wire contract. [ADR-0015](vpay:docs/adr/0015-sdk-parity.md) holds them to **parity per capability**: a testable claim about behaviour on the wire, not a matching method name.

A capability lands in both SDKs in the same pull request, or it is recorded as a **dated, owned gap** (`⛔`, a date, the reason, an owner). Every `✅` cell must name a test that exists in that SDK's own tree.

`cargo xtask verify-sdk-parity` reads [docs/sdks/parity.md](vpay:docs/sdks/parity.md) on every `just verify` and checks it **in both directions**:

- **code → doc:** every `<resource>.<method>` either SDK declares must have a row. A method with no row fails the build, naming its file and line.
- **doc → code:** every method row must name a method at least one SDK declares, unless every cell is a dated `⛔`. And a `✅` may only sit in a column whose own tree declares that method.

What a `✅` does _not_ mean: that the code is bug-free, or that any CI job ran the named test. It means a case exists that would fail if the capability broke.
