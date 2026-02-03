require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
const mongoose = require("mongoose");

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error("MONGO_URI not set in .env");
  process.exit(1);
}

console.log("Connecting to MongoDB Atlas...");
mongoose
  .connect(uri)
  .then((conn) => {
    console.log("SUCCESS: Connected to", conn.connection.host);
    process.exit(0);
  })
  .catch((err) => {
    console.error("FAILED:", err.message);
    process.exit(1);
  });
