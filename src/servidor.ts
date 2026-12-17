import { createServer, type Server } from "node:http";
import { demo, design } from "./atelier.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 13890;
export function createApp(): Server {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string): void => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, "text/html; charset=utf-8", PAGE);
    if (req.method === "GET" && req.url === "/api/health") {
      return send(200, "application/json", `{"ok":true,"agente":"ara1389","porta":${PORT}}`);
    }
    if (req.method === "GET" && req.url === "/api/demo") {
      return send(200, "application/json", JSON.stringify(demo()));
    }
    if (req.method === "POST" && req.url === "/api/design") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(body);
          send(200, "application/json", JSON.stringify(design(parsed.elements)));
        } catch (e) {
          send(400, "application/json", JSON.stringify({ error: String(e) }));
        }
      });
      return;
    }
    return send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  createApp().listen(PORT, "127.0.0.1", () => {
    console.log(`ARA 1389 at http://127.0.0.1:${PORT}`);
  });
}
