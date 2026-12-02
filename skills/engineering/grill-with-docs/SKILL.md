---
name: grill-with-docs
description: A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.
disable-model-invocation: true
---

Call the Skill tool twice, for "grilling" and "domain-modeling".

When the user confirms you have reached a shared understanding, the session is over. Writing the spec is `/to-spec`'s job, and only the user can start it, so end by telling them to run `/to-spec` next in this same conversation, which it turns into the spec (or `/implement`, when the change is small enough to build at once). Don't write a spec, tickets or code yourself, even when the user says "write the spec": point them to `/to-spec` instead.
