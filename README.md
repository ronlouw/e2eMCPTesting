
# Playwright + GitHub MCP in VS Code

This workspace is configured to use the official Playwright MCP server and a Docker-based GitHub MCP server directly in VS Code.

## What is configured

- Workspace MCP server config: `.vscode/mcp.json`
- NPM script to run server manually: `npm run mcp:playwright`
- GitHub MCP server via Docker image: `ghcr.io/github/github-mcp-server`

## One-time setup

1. Install dependencies:

```bash
npm install
```

2. Install Playwright browsers:

```bash
npm run pw:install
```

## Start in VS Code

1. Open this project in VS Code.
2. Run command palette action: `MCP: List Servers`.
3. Start the `github` server.
4. Start the `playwright` server.
5. Approve trust prompts for workspace MCP servers.
6. Enter your GitHub Personal Access Token when prompted for `github_token`.

After startup, GitHub and Playwright tools are available in chat and agent mode.

## Verify quickly

Try this in chat:

"Open https://example.com and take a screenshot."

You should see the tool run and the browser interaction complete.

## Manual run (optional)

You can also run the same MCP server from terminal:

```bash
npm run mcp:playwright
```

## Notes

- This setup uses the official package `@playwright/mcp` via `npx`.
- GitHub MCP in this workspace uses Docker with `GITHUB_PERSONAL_ACCESS_TOKEN` from VS Code input variables.
- Ensure Docker Desktop is installed and running before starting the `github` server.
- The local custom server scaffold in `src/mcp-server/` is still available if you want to implement your own tools later.