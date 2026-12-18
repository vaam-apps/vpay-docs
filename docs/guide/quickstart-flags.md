---
title: Server flags and exit code 78
description: Every server option, its environment variable, and where it is required.
status: built
sources:
  - justfile
skills:
  - vpay-tooling
---

# Server flags and exit code 78

Part of [Run the binaries](/guide/quickstart-binaries).

- **`--config`** (`VPAY_CONFIG`): every mode
- **`--database-url`** (`DATABASE_URL`): every mode
- **`--oauth-signing-key-file`** (`VPAY_OAUTH_SIGNING_KEY_FILE`): serve only; the worker rejects it
- **`--envelope-signing-key-file`, `--envelope-signing-key-next-file`** (`VPAY_ENVELOPE_SIGNING_KEY_FILE`, `VPAY_ENVELOPE_SIGNING_KEY_NEXT_FILE`): serve only, wherever `/v1` or the console is mounted
- **`--bind`** (`VPAY_BIND`): none
- **`--log-format`** (`VPAY_LOG_FORMAT`): none
- **`--observability-bind`** (`VPAY_OBSERVABILITY_BIND`): none; default `0.0.0.0:9090` (`/livez`, `/metrics`)

A missing required option exits with code **`78`** (`EX_CONFIG`) before the port binds, in both modes. Both modes call a rail: the server on a confirm, the worker when it polls. Whether that rail is MTN, Orange or a WireMock stub is a line in the YAML.
