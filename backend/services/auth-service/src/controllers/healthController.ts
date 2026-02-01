import { Request, Response } from 'express';
import mongoose from 'mongoose';

const PORT = parseInt(process.env.PORT || '3001', 10);

function mongoHealthy(): boolean {
  return mongoose.connection.readyState === 1; // 1 = connected
}

export const health = (_req: Request, res: Response): void => {
  const mongoOk = mongoHealthy();
  const payload = {
    status: mongoOk ? 'OK' : 'DEGRADED',
    service: 'auth-service',
    port: PORT,
    mongo: mongoOk ? 'healthy' : 'unhealthy',
  };
  res.status(mongoOk ? 200 : 503).json(payload);
};

export const mongoHealth = (_req: Request, res: Response): void => {
  const ok = mongoHealthy();
  const payload = {
    status: ok ? 'healthy' : 'unhealthy',
    mongo: ok ? 'connected' : 'disconnected',
    readyState: mongoose.connection.readyState,
  };
  res.status(ok ? 200 : 503).json(payload);
};
