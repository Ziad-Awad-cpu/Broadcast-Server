const WebSocket = require("ws");

function startServer(port) {
  const wss = new WebSocket.Server({ port });
  console.log(`🚀 Server started on ws://localhost:${port}`);

  wss.on("connection", (ws) => {
    ws.on("message", (data) => {
      const parsed = JSON.parse(data);
      const timestamp = new Date().toISOString();

      const payload = {
        username: parsed.username || "Anonymous",
        message: parsed.message,
        timestamp
      };

      // Broadcast to all clients
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(payload));
        }
      });
    });
  });

  process.on("SIGINT", () => {
    console.log("\n🛑 Server shutting down...");
    wss.close();
    process.exit(0);
  });
}

module.exports = { startServer };
