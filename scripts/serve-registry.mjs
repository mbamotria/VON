import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.env.PORT ?? 4173);
const files = new Map([
  ["/r/registry.json", new URL("../r/registry.json", import.meta.url)],
  ["/r/feature-card.json", new URL("../r/feature-card.json", import.meta.url)],
]);

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
  const file = files.get(pathname);

  if (!file || (request.method !== "GET" && request.method !== "HEAD")) {
    response.writeHead(404, { "content-type": "application/json" });
    response.end(JSON.stringify({ error: "Not found" }));
    return;
  }

  try {
    const body = await readFile(file);
    response.writeHead(200, {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      "cache-control": "no-store",
    });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch {
    response.writeHead(500, { "content-type": "application/json" });
    response.end(JSON.stringify({ error: "Registry file unavailable" }));
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`VON registry listening at http://127.0.0.1:${port}/r/registry.json`);
});
