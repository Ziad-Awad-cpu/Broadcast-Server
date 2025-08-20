const WebSocket = require("ws");

function startClient(port, username) {
  const ws = new WebSocket(`ws://localhost:${port}`);

  ws.on("open", () => {
    console.log(`✅ Connected to server as ${username}`);
    console.log("Type a message and press Enter....")
    process.stdin.on("data", (data) => {
      const message = data.toString().trim();
      ws.send(JSON.stringify({ username, message }));
    });
  });

  ws.on("message", (data) => {
    const { username, message, timestamp } = JSON.parse(data);
    console.log(`[${timestamp}] ${username}: ${message}`);
  });
}

module.exports = { startClient };
