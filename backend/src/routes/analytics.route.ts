import { Router } from 'express';

import { AnalyticsController } from '../controllers/analytics.controller.js';

const router = Router();
const controller = new AnalyticsController();

router.post('/emotion-trend', (req, res, next) =>
  controller.emotionTrend(req, res, next),
);
router.post('/keywords', (req, res, next) => controller.keywords(req, res, next));
router.post('/associations', (req, res, next) =>
  controller.associations(req, res, next),
);

export default router;

