# Security policy

## Supported versions

Only the latest published version receives security fixes.

## Reporting a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/om-surushe/efficient-search/security/advisories/new). Do not include API keys, search-engine IDs, private queries, or other credentials in a public issue.

## Credential handling

- Keep `GOOGLE_API_KEY` and `SEARCH_ENGINE_ID` in the MCP client's environment or secret store.
- Never commit credentials or place them in prompts, screenshots, logs, or bug reports.
- Use a restricted Google API key limited to the Custom Search API and the required application/network context.
- Rotate a credential immediately if it may have been exposed.

The server sends search queries and credentials to the Google Programmable Search API. Search results and queries are returned to the connected MCP client and may be retained in that client's logs or transcripts.
