# Project architecture

- Keep TanStack Start pinned to a security-patched version compatible with Vite 7; newer releases requiring Vite 8 emit Rolldown-only entry options and break preview builds.
- Deduplicate router packages and bundle Start's router consumers during SSR so all page elements share the same router context.
