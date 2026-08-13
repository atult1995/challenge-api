const express = require("express");
const app = express();
const cors = require("cors");
const { createClient } = require("redis");

const redisClient = createClient({
  url: process.env.REDIS_URL ?? "redis://localhost:6379",
});

app.use(cors());
app.use(express.json());

app.get("/health", async (req, res) => {
  return res.status(200).json({ status: "UP" });
});

async function init() {
  try {
    if (!redisClient.isOpen) await redisClient.connect();
    console.log("Connected to redis");

    const port = process.env.PORT || 2000;
    app.listen(port, () => {
      console.log("App listening on ", port);
    });
  } catch (err) {
    console.error("Startup failed:", err);
    process.exit(1);
  }
}

init();

function shutdown() {
  if (redisClient.isOpen) {
    redisClient.quit().catch(() => {});
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
