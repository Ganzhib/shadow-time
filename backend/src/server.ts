import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';

import { registerRoutes } from './routes/register.js';
import { initRealtimeGateway } from './ws/realtimeGateway.js';
import { scheduleJobs } from './jobs/scheduler.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
const port = process.env.PORT ?? 4000;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '5mb' }));

registerRoutes(app);
app.use(errorHandler);
scheduleJobs();

const server = app.listen(port, () => {
  console.log(`[shadowTime-backend] listening on ${port}`);
});

initRealtimeGateway(server);

