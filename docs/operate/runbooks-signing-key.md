---
title: "Runbooks: rotate the signing key"
description: The RS256 key vpay's OAuth provider signs tokens with.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/runbooks/rotate-signing-key.md
skills:
  - vpay-ops
---

# Rotate the signing key {#rotate-the-signing-key}

Part of [Runbooks](/operate/runbooks). **When:** rotating the RS256 key vpay's OAuth provider signs tokens with (merchant tokens where `machine_tokens` is permitted, staff tokens where `human_login` is served), or a server crash-looping on a retired `kid`. This is not the signed `/v1`'s response key: that pair is rotated by publishing `next` first and then swapping the seeds ([Signed requests](/api/signed-rotation)), and no runbook covers it yet.

- Rotation is a restart: replace the Secret, restart the server Deployment. The old key keeps verifying for a 24-hour overlap.
- **Rolling back to a retired key is exit 78, not a fix.** Roll forward: put the current key back or rotate to a new one.
- Only the server mounts the key; there is nothing to restart on the worker.

_Evidence:_ unit and integration tests against containers; no rotation has ever been performed on a deployment. [docs/runbooks/rotate-signing-key.md](vpay:docs/runbooks/rotate-signing-key.md)
