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
 * @fileoverview 记录路由
 * @author 甘智斌
 * @created 2025
 */

import { Router } from 'express';
import multer from 'multer';
import { RecordController } from '../controllers/record.controller.js';

const router = Router();
const controller = new RecordController();

// 配置 multer 用于文件上传
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
});

// 文字记录
router.post('/text', (req, res, next) => controller.createTextRecord(req, res, next));

// 语音记录（单个音频文件）
router.post('/voice', upload.single('audio'), (req, res, next) => 
  controller.createVoiceRecord(req, res, next)
);

// 图片记录（多个图片文件）
router.post('/photo', upload.array('photos', 9), (req, res, next) => 
  controller.createPhotoRecord(req, res, next)
);

// 通用文件上传
router.post('/upload', upload.single('file'), (req, res, next) => 
  controller.uploadFile(req, res, next)
);

// 草稿管理
router.get('/draft', (req, res, next) => controller.getDraft(req, res, next));
router.post('/draft', (req, res, next) => controller.saveDraft(req, res, next));

export default router;
