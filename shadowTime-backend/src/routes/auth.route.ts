import { Router } from 'express';

import { AuthController } from '../controllers/auth.controller.js';

const router = Router();
const controller = new AuthController();

router.post('/login', (req, res, next) => controller.login(req, res, next));
router.post('/verify', (req, res, next) => controller.verifyOtp(req, res, next));

export default router;

