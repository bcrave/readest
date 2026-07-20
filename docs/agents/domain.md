# Domain Docs

Before exploring the codebase, read:

- `CONTEXT.md` at the repository root
- Relevant ADRs under `docs/adr/`
- `CONTEXT-MAP.md`, if introduced later

If these files do not exist, proceed silently. Domain-modeling workflows create them when terminology or architectural decisions are resolved.

## Layout

This repository currently uses a single context:

```
/
├── CONTEXT.md
└── docs/adr/
```

## Vocabulary

Use terms defined in `CONTEXT.md` consistently. If a needed concept is missing, reconsider the terminology or note the gap for domain modeling.

## ADR conflicts

Explicitly identify proposals that contradict an existing ADR rather than silently overriding the recorded decision.
