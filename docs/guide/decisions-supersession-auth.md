---
title: Supersession in authentication and agents
description: The later chain of ADRs from 0008 to 0037.
status: built
sources:
  - docs/adr/0035-v1-is-a-signed-message-not-a-token.md
skills:
  - vpay-conventions
---

# Supersession in authentication and agents

Part of [how decisions supersede each other](/guide/decisions-supersession).

| Older               | Relation                                  | Later                  |
| ------------------- | ----------------------------------------- | ---------------------- |
| 0008                | extended by, proposed                     | 0022 surface isolation |
| 0022                | extended by, proposed                     | 0033 MCP surface       |
| 0010                | superseded for `/v1` by                   | 0035 signed `/v1`      |
| 0035                | superseded in part by                     | 0037 `auth.methods`    |
| 0017                | superseded by                             | 0036 console keys      |
| 0030                | superseded by                             | 0036                   |
| 0008                | credential superseded by                  | 0036                   |
| 0037                | restores 0017's and 0030's sign-in beside | 0036                   |
| 0021 Flutter plugin | extended by, proposed                     | 0023 Tauri plugin      |
