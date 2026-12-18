---
title: "Deployment on Kubernetes: the shape"
description: What the chart renders, and what the operator creates.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/adr/0022-surface-isolation-and-independent-scaling.md
  - docs/adr/0013-database-backups-and-retention.md
skills:
  - vpay-ops
---

# The shape of a Kubernetes deployment {#the-shape-of-a-kubernetes-deployment}

Part of [Deployment on Kubernetes](/operate/deployment-kubernetes).

```mermaid
flowchart TD
  subgraph edge["Ingress or Gateway API HTTPRoute"]
    V1["/v1"]
    TOK["/v1/oauth/token — tighter limit-rps; mounted only with machine_tokens"]
    PRV["/provider — rail callbacks"]
  end
  subgraph chart["deploy/helm/vpay — rendered, never applied"]
    SRV["-server Deployment, vpay-server image"]
    WRK["-worker Deployment, same image, args worker"]
    MGT["-management, optional: /dash/v1"]
    CHK["-checkout, optional"]
    DSH["-dashboard, optional"]
    CM["ConfigMap: profile overlay, subPath"]
  end
  subgraph operator["Created by the operator — the chart makes none"]
    SEC["Secrets: database, signingKey, envelopeKeys, rails"]
    PG[("Postgres")]
  end
  V1 --> SRV
  TOK --> SRV
  PRV --> SRV
  CM --> SRV
  CM --> WRK
  SEC --> SRV
  SEC --> WRK
  SRV --> PG
  WRK --> PG
  MGT --> PG
  DSH -->|"sign-in calls from its server, in-cluster"| MGT
  VAAM["a registered service (vaam)"] -.->|"/svc/v1, in-cluster, serviceIngress.peers"| SRV
  WRK -->|"egress"| RAILS["MTN MoMo, Orange Money, Notch Pay"]
  SRV -->|"egress"| RAILS
  MGT -.->|"egress, staff SSO only"| IDP["OpenID Connect provider"]
```

The chart renders the server and worker always; the management tier, the checkout page and the dashboard only behind their own `.enabled` flags (all off by default). The management tier and the server autoscaler come from [ADR-0022](vpay:docs/adr/0022-surface-isolation-and-independent-scaling.md), which is still **Proposed**. The chart creates **no Secret and no database**: backups, point-in-time recovery and retention are an obligation on whoever runs Postgres, and the policy for them ([ADR-0013](vpay:docs/adr/0013-database-backups-and-retention.md)) is also only proposed. No vpay database has ever been backed up.
