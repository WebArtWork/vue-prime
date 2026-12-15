# @wawjs/vue-prime-mcp: notes for coding agents

A Model Context Protocol server (binary `vue-prime-mcp`) that gives an AI assistant the vue-prime component
documentation: props, events, slots, theming and examples. Run it with `npx -y @wawjs/vue-prime-mcp`; the README has
the setup for Claude Code, Cursor, VS Code, Windsurf and Claude Desktop.

## How it is built

- `src/index.ts` starts the server on top of `@wawjs/css-prime-mcp`, passes it the component data in
  `data/components.json` and adds the Vue composable tools (`list_composables`, `get_composable`: `useToast`,
  `useConfirm`, `useDialog`, `useStyle`, `usePrimeVue`).
- The component tools themselves come from `@wawjs/css-prime-mcp`.
- `tsup` builds `dist/index.js`. This package is published from its own folder, not from `dist/` like most of the
  others, so `files` in `package.json` decides what ships.

## Rules

- `data/components.json` is generated documentation data (see its `generatedAt`). Refresh it from the docs source;
  do not hand-edit entries.
- Write to stderr or through the server protocol only. Anything printed to stdout breaks the MCP transport.
- Node 20 or newer.
- Say "vue-prime" and `@wawjs/vue-prime` in new text, not "PrimeVue", except for the names of upstream APIs.
- Breaking changes: `BREAKING.md`. Changes: `CHANGELOG.md`.
