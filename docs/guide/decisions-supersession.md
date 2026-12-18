---
title: How decisions supersede each other
description: The chain of supersession and extension among the ADRs at this release.
status: built
sources:
  - docs/adr/0001-record-architecture-decisions.md
skills:
  - vpay-conventions
---

# How decisions supersede each other

An accepted ADR is never edited to change what it decided. A new ADR supersedes it, and dated addenda (0004, 0008) or amendments (0010, 0011) record where code differs.

The older status line gets a dated note: 0009, 0017 and 0019 point at 0030; 0029 at 0031. In <Release />, 0010 points at 0035; 0008, 0017 and 0030 at 0036; 0035 at 0037. 0030 also records its restoration under 0037.

- **0004 musl** (architecture superseded by): 0014
- **0008 scope** (mechanism): 0009 own OP
- **0009** (`/v1` boundary superseded by): 0010
- **0009** (audience half superseded by): 0017
- **0017** (extended by): 0018
- **0017** (decision 1 amended by): 0019, 0030
- **0009** (human step amended by): 0030
- **0019** (R1 to R4 taken in): 0030
- **0002 port** (narrowed, interim): 0012
- **0002** (extended by): 0032
- **0029** (rule 3 amended by): 0031
- **0024** (question 3 answered by): 0025
- **0025** (open question answered by): 0027
- **0026** (D8 concluded by): 0028
- **0011** (restated in): 0016

More: [the unbuilt decisions](/guide/decisions-unbuilt) and [signed messages](/guide/decisions-supersession-auth).
