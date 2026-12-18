---
title: "Configuration"
description: "How vpay is configured: YAML in git, and boot refusals."
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0003-yaml-configuration.md
skills:
  - vpay-ops
---

# Configuration

Everything that decides where money goes (which rails exist, their hosts and credentials, which merchants may authenticate, where webhooks are sent) lives in YAML files in git, is loaded once at boot, and is validated hard enough that a bad file stops the process before it binds a port. There is no admin UI and the dashboard cannot change any of it ([ADR-0003](vpay:docs/adr/0003-yaml-configuration.md)). A change is a reviewed pull request and a redeploy, which is the point: configuration gets diffs, review and rollback, and a half-configured gateway never serves traffic.

Agents load [vpay-ops](skill:vpay-ops).

- [Two layers: flags, then the file](/operate/configuration-layers), [the envelope key flags](/operate/configuration-envelope)
- [A profile selects a file](/operate/configuration-profile), [the four shipped files](/operate/configuration-files)
- [How a configuration is resolved at boot](/operate/configuration-boot), [its rules](/operate/configuration-boot-rules)
- [The checkout page's own files](/operate/configuration-checkout), [what can go wrong](/operate/configuration-problems)
- Status: [now](/operate/configuration-status), [the rest](/operate/configuration-status-more); [go deeper](/operate/configuration-deeper)
- [Credentials and boot rules](/operate/configuration-credentials)
