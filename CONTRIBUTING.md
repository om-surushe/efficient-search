# Contributing to Efficient Search

Small, focused fixes are welcome.

## Setup

```bash
git clone https://github.com/YOUR_USERNAME/efficient-search.git
cd efficient-search
bun install
```

## Checks

Run these before opening a pull request:

```bash
bun test
bun run typecheck
bun run build
bun run lint
```

Add a regression test when behavior changes. Keep credentials out of commits; tests must not require a live Google API key.

## Project structure

```text
src/
├── index.ts                  MCP server and tool handlers
├── lib/
│   ├── google-search-client.ts
│   ├── result-enricher.ts
│   └── search-cache.ts
└── types/
    └── index.ts
tests/
└── search.test.ts
```

Pull requests should explain the problem, the change, and the commands used to validate it. Security reports should be sent privately to the maintainer rather than filed as public issues.

Contributions are licensed under the repository's MIT License.
