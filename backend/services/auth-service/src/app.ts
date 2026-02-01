import express, { Application } from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes";
import { health, mongoHealth } from "./controllers/healthController";

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);

// Health checks
app.get("/health", health);
app.get("/health/mongo", mongoHealth);

export default app;
