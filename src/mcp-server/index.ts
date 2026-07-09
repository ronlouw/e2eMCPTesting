// src/mcp-server/index.ts
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { chromium, Browser, Page } from "playwright";
import { registerTools } from "./tools.js";

let browser: Browser | null = null;
let page: Page | null = null;

const server = new Server(
  {
    name: "playwright-mcp-server",
    version: "1.0.0"
  },
  {
    capabilities: {
      tools: {}
    }
  }
);

// Initialize browser on first use
async function ensureBrowser(): Promise<Page> {
  if (!browser) {
    browser = await chromium.launch({
      headless: false
    });
    page = await browser.newPage();
  }
  return page!;
}

// Register all tools
registerTools(server, ensureBrowser);

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Playwright MCP Server running");
}

main().catch(console.error);