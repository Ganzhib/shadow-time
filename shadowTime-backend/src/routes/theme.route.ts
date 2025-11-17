import { Router } from 'express';

import { ThemeController } from '../controllers/theme.controller.js';

const router = Router();
const controller = new ThemeController();

router.get('/', (req, res, next) => controller.list(req, res, next));
router.post('/', (req, res, next) => controller.create(req, res, next));

export default router;

