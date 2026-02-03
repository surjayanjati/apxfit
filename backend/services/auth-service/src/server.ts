import dotenv from "dotenv";

import app from "./app";
import connectDB from "./config/database";

dotenv.config();

const PORT = parseInt(process.env.PORT ?? "3001", 10);

function startServer(): void {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Auth Service running on port ${PORT}`);
  });
}

connectDB()
  .then(() => startServer())
  .catch((err) => {
    console.error("MongoDB connection failed (degraded mode):", err.message);
    startServer();
  });
