import express, { Application } from "express";
import cors from "cors";

import { health, mongoHealth } from "./controllers/healthController";
import { validateAdmin, validateUser } from "./controllers/validateController";
import adminRoutes from "./routes/adminRoutes";
import targetRoutes from "./routes/targetRoutes";
import userRoutes from "./routes/userRoutes";

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// JWT validation endpoints for nginx auth_request
app.get("/auth/validate/user", validateUser);
app.get("/auth/validate/admin", validateAdmin);

// API routes under /api/auth
app.use("/api/auth/user", userRoutes);
app.use("/api/auth/user/targets", targetRoutes);
app.use("/api/auth/admin", adminRoutes);

app.get("/health", health);
app.get("/health/mongo", mongoHealth);

export default app;
