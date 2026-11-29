import assert from "node:assert/strict";
import test from "node:test";
import { startServer } from "../scripts/dev-server.mjs";

test("local server exposes the website and MCP tools", async t => {
  const server = await startServer(0);
  t.after(() => server.close());
  const { port } = server.address();

  const page = await fetch(`http://127.0.0.1:${port}/`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /ریتمو/);

  const mcp = await fetch(`http://127.0.0.1:${port}/mcp`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  });
  const body = await mcp.json();
  assert.deepEqual(body.result.tools.map(tool => tool.name), ["search_concerts", "book_concert_date", "list_concert_sources"]);
});
