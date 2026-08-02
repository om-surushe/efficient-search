# Contributing to Efficient Search

Small, focused fixes are welcome.

## Setup

```bash
git clone https://github.com/YOUR_USERNAME/efficient-search.git
cd efficient-search
npm ci
```

## Checks

Run these before opening a pull request:

```bash
npm test
npm run typecheck
npm run lint
npm run build
npm run test:server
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

Pull requests should explain the problem, the change, and the commands used to validate it. Report security problems through [GitHub private vulnerability reporting](https://github.com/om-surushe/efficient-search/security/advisories/new), not a public issue.

Contributions are licensed under the repository's MIT License.
