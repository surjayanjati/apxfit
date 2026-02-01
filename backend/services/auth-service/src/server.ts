import dotenv from "dotenv";

import app from "./app";
import connectDB from "./config/database";

dotenv.config();

const PORT = parseInt(process.env.PORT ?? "3001", 10);

connectDB()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Auth Service running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
