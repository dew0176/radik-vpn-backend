
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.url === "/health") {
    res.writeHead(200);
    return res.end(JSON.stringify({
      status: "online",
      service: "RADIK VPN",
      protocol: "VLESS"
    }));
  }

  res.writeHead(200);
  res.end(JSON.stringify({
    message: "Добро пожаловать в RADIK VPN"
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`RADIK VPN запущен на порту ${PORT}`);
});
