/**
 * Copyright (c) 2025 甘智斌
 * 
 * Shadow-Time (流影时光) is licensed under Mulan PSL v2.
 * You can use this software according to the terms and conditions of the Mulan PSL v2.
 * You may obtain a copy of Mulan PSL v2 at:
 *         http://license.coscl.org.cn/MulanPSL2
 * 
 * THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
 * EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
 * MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
 * See the Mulan PSL v2 for more details.
 * 
 * @fileoverview 后端服务器入口文件 - Express服务器配置和启动
 * @author 甘智斌
 */

import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';

import { registerRoutes } from './routes/register.js';
import { initRealtimeGateway } from './ws/realtimeGateway.js';
import { scheduleJobs } from './jobs/scheduler.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { swaggerSpec } from './config/swagger.js';

const app = express();
const port = process.env.PORT ?? 4000;

// Security and parsing middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable for Swagger UI
}));
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Swagger API documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Shadow-Time API Documentation',
}));

// Swagger JSON endpoint
app.get('/api-docs.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// Register API routes
registerRoutes(app);

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
const server = app.listen(port, () => {
  console.log(`[shadowTime-backend] Server listening on port ${port}`);
  console.log(`[shadowTime-backend] Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`[swagger-ui] http://localhost:${port}/api-docs]`)
});

// Initialize optional features
initRealtimeGateway(server);
scheduleJobs();

