import express, { type Express } from 'express';
import cors from 'cors';
import type { HealthResponse } from '@p6killer/shared';

export const app: Express = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  const response: HealthResponse = { status: 'ok' };
  res.json(response);
});

app.get('/', (_req, res) => {
  res.json({ message: 'P6Killer API Server' });
});