import { Router } from 'express';

import { DiaryController } from '../controllers/diary.controller.js';

const router = Router();
const controller = new DiaryController();

router.get('/', (req, res, next) => controller.list(req, res, next));
router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/:id', (req, res, next) => controller.detail(req, res, next));
router.put('/:id', (req, res, next) => controller.update(req, res, next));
router.delete('/:id', (req, res, next) => controller.remove(req, res, next));

export default router;

