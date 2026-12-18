---
title: Run the binaries
description: Start vpay-server directly, with the keys it needs and the rail variables it checks.
status: partial
sources:
  - justfile
skills:
  - vpay-tooling
---

# Run the binaries

Part of [Run it locally](/guide/quickstart). Every option can also come from an environment variable; an explicit flag wins. `--help` shows the live set:

```bash
cargo run -p vpay-server -- --help
cargo run -p vpay-server -- worker --help
```

The server needs three keys before it starts: an RS256 key for its OAuth provider, and the two Ed25519 response keys (current and next) the signed `/v1` seals answers with. Generate them offline:

```bash
cargo xtask gen-signing-key --out ./secrets   # writes ./secrets/oauth-signing-key.pem
cargo xtask gen-envelope-key --out ./secrets --name envelope-signing-key        # .seed and .pub
cargo xtask gen-envelope-key --out ./secrets --name envelope-signing-key-next
```

Every merchant pins the `.pub` files. A merchant's own signing key is another pair, registered in YAML as `cose_keys`.

The rail credentials in `config/application.yml` are `${VAR}` placeholders, and an unresolved one is a fatal startup error. Every one must be **set**, even if empty:

```bash
export MTN_SUBSCRIPTION_KEY=dev MTN_API_KEY=dev \
       MTN_API_USER=11111111-2222-3333-4444-555555555555 \
       MTN_DISBURSEMENT_SUBSCRIPTION_KEY= MTN_DISBURSEMENT_API_KEY= \
       MTN_DISBURSEMENT_API_USER= \
       ORANGE_MERCHANT_KEY=dev ORANGE_CLIENT_ID=dev ORANGE_CLIENT_SECRET=dev

# flags win over env vars
cargo run -p vpay-server -- \
  --config config/application.yml \
  --database-url postgres://vpay:vpay@localhost:5432/vpay \
  --oauth-signing-key-file ./secrets/oauth-signing-key.pem \
  --envelope-signing-key-file ./secrets/envelope-signing-key.seed \
  --envelope-signing-key-next-file ./secrets/envelope-signing-key-next.seed \
  --bind 127.0.0.1:8080 --log-format text
```

The three Disbursements variables are empty on purpose: no real MTN Disbursements credential exists, so a refund answers `ProviderError::Config`, naming the blank variable. See [the flags](/guide/quickstart-flags).
