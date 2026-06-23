#!/usr/bin/env node

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createMcpServer, startHttpMode, TOOL_COUNT } from "./server.js";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const httpMode = args.includes("--http");
  const portIdx = args.indexOf("--port");
  const parsedPort = portIdx !== -1 ? parseInt(args[portIdx + 1], 10) : NaN;
  const port = Number.isFinite(parsedPort) ? parsedPort : 3001;

  if (httpMode) {
    await startHttpMode(port);
  } else {
    const server = createMcpServer();
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error(`[tilda-mcp] Сервер запущен (stdio). ${TOOL_COUNT} инструментов. Требуется TILDA_PUBLIC_KEY + TILDA_SECRET_KEY.`);
  }
}

main().catch((error) => {
  console.error("[tilda-mcp] Ошибка:", error);
  process.exit(1);
});

export { createMcpServer } from "./server.js";
