import { Router } from 'express';

import { WeatherController } from '../controllers/weather.controller.js';

const router = Router();
const controller = new WeatherController();

router.get('/now', (req, res, next) => controller.current(req, res, next));

export default router;
