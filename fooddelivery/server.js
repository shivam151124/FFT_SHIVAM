const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const orders = [];

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
}

function createOrder(req, res) {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
    if (body.length > 100_000) req.destroy();
  });
  req.on("end", () => {
    try {
      const order = JSON.parse(body);
      if (!order.customerName || !order.address || !Array.isArray(order.items) || !order.items.length) {
        sendJson(res, 400, { error: "Name, address and items are required" });
        return;
      }
      const savedOrder = {
        id: `QB${Date.now().toString().slice(-7)}`,
        customerName: order.customerName.trim(),
        address: order.address.trim(),
        items: order.items,
        total: Number(order.total),
        status: "Preparing",
        createdAt: new Date().toISOString()
      };
      orders.push(savedOrder);
      sendJson(res, 201, savedOrder);
    } catch {
      sendJson(res, 400, { error: "Invalid JSON" });
    }
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (url.pathname === "/api/orders" && req.method === "GET") {
    sendJson(res, 200, orders);
    return;
  }
  if (url.pathname === "/api/orders" && req.method === "POST") {
    createOrder(req, res);
    return;
  }

  const routes = { "/": "home.html", "/cart": "cart.html", "/orders": "orders.html" };
  if (routes[url.pathname]) {
    serveFile(res, path.join(ROOT, routes[url.pathname]));
    return;
  }

  const staticFile = path.join(ROOT, url.pathname.replace(/^\/+/, ""));
  if (staticFile.startsWith(ROOT) && fs.existsSync(staticFile) && fs.statSync(staticFile).isFile()) {
    serveFile(res, staticFile);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

server.listen(PORT, () => console.log(`QuickBite running at http://localhost:${PORT}`));
