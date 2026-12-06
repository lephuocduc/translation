const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const PORT = 3456;
const HTML_PATH = path.join(__dirname, "index.html");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) {
    fs.readFile(HTML_PATH, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Cannot read index.html");
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(data);
    });
    return;
  }

  if (req.method === "POST" && req.url === "/save") {
    let body = "";
    req.on("data", chunk => { body += chunk; });
    req.on("end", () => {
      try {
        const items = JSON.parse(body);
        const html = fs.readFileSync(HTML_PATH, "utf8");
        const serialized = JSON.stringify(items, null, 2)
          .split("\n")
          .map((line, i) => (i === 0 ? line : "    " + line))
          .join("\n");

        const updated = html.replace(
          /\/\/ DATA_START[\s\S]*?\/\/ DATA_END/,
          `// DATA_START\n    const ITEMS = ${serialized};\n    // DATA_END`
        );

        fs.writeFileSync(HTML_PATH, updated, "utf8");
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, "127.0.0.1", () => {
  const url = `http://localhost:${PORT}`;
  console.log(`Đang chạy tại ${url} (Tự động lưu thẳng vào index.html)`);
  console.log("Đóng cửa sổ này khi không dùng nữa.");
  exec(`start "" "${url}"`);
});
