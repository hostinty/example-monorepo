const { createServer } = require("node:http");

const flag = process.argv.indexOf("--port");
const port = Number(process.env.PORT ?? (flag > -1 ? process.argv[flag + 1] : 3000));

createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end("<h1>Hello from the self-contained app of the Hostinty gate fixture.</h1>");
}).listen(port, "0.0.0.0", () => console.log(`standalone listening on ${port}`));
