import { createServer } from "node:http";
import { greeting } from "@fixture/greeting";

const flag = process.argv.indexOf("--port");
const port = Number(process.env.PORT ?? (flag > -1 ? process.argv[flag + 1] : 8080));

createServer((req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ ok: true, message: greeting("api"), path: req.url }));
}).listen(port, "0.0.0.0", () => console.log(`api listening on ${port}`));
