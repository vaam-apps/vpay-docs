---
title: "Configuration: how it is resolved at boot"
description: The boot order, and which failures exit 78 or 69.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# How a configuration is resolved at boot {#how-a-configuration-is-resolved-at-boot}

Part of [Configuration](/operate/configuration). Rules: [unresolved placeholders and reconcile](/operate/configuration-boot-rules).

```mermaid
flowchart TD
  A["parse flags and env vars"] --> B["read config/application.yml"]
  B --> C{"application-PROFILE.yml exists?"}
  C -->|yes| D["deep-merge the overlay"]
  C -->|"no — silently accepted"| E
  D --> E["resolve every ${VAR} from the environment"]
  E -->|"a name is unset"| X78["exit 78: fix the deploy"]
  E --> F["Config::validate_all"]
  F -->|"a rule fails"| X78
  F --> G["join YAML rails against the linked adapters"]
  G -->|"no adapter, or incoherent capabilities"| X78
  G --> H["serve only: load the RS256 signing key"]
  H -->|"missing, unreadable, not RSA, under 2048 bits"| X78
  H --> H2["serve only: load the two Ed25519 response keys"]
  H2 -->|"missing, malformed, or the same seed twice"| X78
  H2 --> I["connect to Postgres, run migrations"]
  I -->|"no DATABASE_URL"| X78
  I -->|"unreachable"| X69["exit 69: wait for Postgres"]
  I --> J["reconcile currencies and providers, one advisory-locked transaction"]
  J -.->|"not built"| K["record a config hash"]
  J --> L["bind listeners and serve"]
```

The exit codes are a contract an operator can act on: **78 means fix the deployment, and restarting will not help; 69 means the database is not there yet, and waiting is correct.** Every configuration failure in the diagram is checked before the database is contacted except the missing `DATABASE_URL`, which is raised at the connection step and is still 78.
