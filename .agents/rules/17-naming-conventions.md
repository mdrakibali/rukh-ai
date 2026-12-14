---
trigger: glob
globs: "**/*.ts, **/*.tsx, **/*.py"
description: "Naming for components, types, functions, files, and constants."
---

# Naming Conventions

Adapted from durable naming practice. Next.js page files, vinext imports, and product-specific admin paths are excluded.

- Use PascalCase for exported React components and TypeScript types.
- Use camelCase for functions, variables, and hooks. Hook files start with `use`.
- Use `UPPER_SNAKE_CASE` for fixed constants.
- Name files for the feature they own. Keep a descriptive suffix when it prevents collisions, such as `conversation.types.ts`.
- Use `Schema` for a Zod schema once Zod is introduced at an unchecked boundary. Until then, keep Pydantic models on the server.
- Predicates start with `is` or `has`.
- Keep a one-off props type local. Move a type that two modules share into the feature `types/` module. Shared form props live in `packages/design-system/src/types/form.types.ts`.
