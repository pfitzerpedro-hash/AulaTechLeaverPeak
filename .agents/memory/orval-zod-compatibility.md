---
name: Orval and Zod compatibility
description: Compatibility constraint between the workspace's Orval Zod output and the installed Zod major version.
---

When the generated Zod package uses Zod 3, OpenAPI `integer` schemas can generate `z.int()`, which is unavailable in the installed Zod 3 runtime. Prefer compatible numeric schemas or align the Zod/Orval versions before regenerating.

**Why:** Codegen can succeed while the workspace typecheck fails, leaving every generated API schema unusable.

**How to apply:** After changing OpenAPI, always run codegen plus `typecheck:libs`; resolve generator/runtime mismatches before building routes or frontend consumers.