---
title: "Deployment on Kubernetes: Notch Pay keys"
description: Three keys in the rails Secret, without a trailing newline.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/runbooks/callback-endpoints.md
skills:
  - vpay-ops
---

# A Notch Pay overlay adds three keys

Part of [What must exist before a pod can start](/operate/deployment-kubernetes-needed). **A Notch Pay overlay adds three keys to the rails Secret**: the public and private keys and, since v0.12.0, the webhook endpoint's Hash Key (`NOTCHPAY_HASH_KEY`, read as `credentials.callback_signing_secret`). Add each to the Secret before rolling an overlay that references it, since an unresolved placeholder is exit 78. A livemode deployment without the Hash Key refuses to boot unless the overlay says `callbacks: { verify: off }`. Create the value without a trailing newline (`--from-literal` or `printf %s`, not `echo` into a file): a value with surrounding whitespace is refused with exit 78 too ([Notch Pay](/rails/notchpay-signatures#webhook-signatures)).
