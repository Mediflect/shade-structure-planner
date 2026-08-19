# Project Instructions

## Commands

- `npm run dev` to run a dev server
- `npm run lint` to check for lint issues via ESLint
- `npm run format` to format code via Prettier

## Code Conventions

- Do not style by hand; use Prettier instead
- No nested ternaries; prefer `if/else` or early returns
- No magic numbers; use named constants instead
- camelCase for values & functions, PascalCase for components, UPPER_SNAKE for named literals
- Always use === and !== for equality checks
- Event handlers are prefixed with "handle" and named for what they do (`handleEndDrag`), not the DOM event (`pointerup`)
