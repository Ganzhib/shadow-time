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
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

import { Router } from 'express';

import { DiaryController } from '../controllers/diary.controller.js';

const router = Router();
const controller = new DiaryController();

// 列表和视图
router.get('/', (req, res, next) => controller.list(req, res, next));
router.get('/timeline', (req, res, next) => controller.timeline(req, res, next));
router.get('/calendar', (req, res, next) => controller.calendar(req, res, next));
router.get('/public', (req, res, next) => controller.publicDiaries(req, res, next));

// CRUD
router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/:id', (req, res, next) => controller.detail(req, res, next));
router.put('/:id', (req, res, next) => controller.update(req, res, next));
router.delete('/:id', (req, res, next) => controller.remove(req, res, next));

export default router;

