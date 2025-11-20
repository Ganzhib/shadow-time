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

const express = require('express');
const multer = require('multer');
const OSS = require('ali-oss');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { exec } = require('child_process');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 自定义路由处理上传的图片（支持中文文件名）
// 使用通配符路由匹配所有uploads下的文件
app.get('/uploads/*', (req, res) => {
  try {
    // 获取请求路径，去掉 /uploads/ 前缀
    const requestPath = req.path.replace(/^\/uploads\//, '');
    
    // 解码文件名，处理URL编码
    let filename = decodeURIComponent(requestPath);
    
    // 构建文件路径
    const filePath = path.join(__dirname, 'uploads', filename);
    
    // 安全检查：确保文件路径在uploads目录内，防止路径遍历攻击
    const uploadsDir = path.join(__dirname, 'uploads');
    const resolvedPath = path.resolve(filePath);
    const resolvedUploadsDir = path.resolve(uploadsDir);
    
    if (!resolvedPath.startsWith(resolvedUploadsDir)) {
      console.error('路径遍历攻击尝试:', filename);
      return res.status(403).json({ error: '禁止访问' });
    }
    
    // 检查文件是否存在
    if (!fs.existsSync(filePath)) {
      console.error('文件不存在:', filePath);
      console.error('请求路径:', req.path);
      console.error('解码后的文件名:', filename);
      // 列出uploads目录中的文件以便调试
      try {
        const files = fs.readdirSync(uploadsDir);
        console.error('uploads目录中的文件:', files.slice(0, 5));
      } catch (e) {
        console.error('无法读取uploads目录:', e.message);
      }
      return res.status(404).json({ error: '文件不存在', path: filePath });
    }
    
    // 设置正确的Content-Type
    const ext = path.extname(filename).toLowerCase();
    const contentTypeMap = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp'
    };
    const contentType = contentTypeMap[ext] || 'application/octet-stream';
    
    // 设置响应头
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=31536000'); // 缓存1年
    
    // 发送文件
    res.sendFile(filePath, { root: __dirname }, (err) => {
      if (err) {
        console.error('发送文件错误:', err);
        if (!res.headersSent) {
          res.status(500).json({ error: '读取文件失败', message: err.message });
        }
      } else {
        console.log('成功发送文件:', filename);
      }
    });
  } catch (error) {
    console.error('读取文件错误:', error);
    console.error('请求路径:', req.path);
    if (!res.headersSent) {
      res.status(500).json({ error: '读取文件失败', message: error.message });
    }
  }
});

// 配置OSS客户端
let ossClient = null;
if (process.env.OSS_REGION && process.env.OSS_ACCESS_KEY_ID) {
  ossClient = new OSS({
    region: process.env.OSS_REGION,
    accessKeyId: process.env.OSS_ACCESS_KEY_ID,
    accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET,
    bucket: process.env.OSS_BUCKET
  });
}

// 配置multer用于处理文件上传
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = 'uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('只允许上传图片文件 (jpeg, jpg, png, gif, webp)'));
    }
  }
});

// 上传图片到OSS
async function uploadToOSS(filePath, fileName) {
  if (!ossClient) {
    throw new Error('OSS未配置，请检查环境变量');
  }
  
  try {
    // 上传文件，OSS会自动处理文件名编码
    const result = await ossClient.put(fileName, filePath);
    // 删除本地临时文件
    fs.unlinkSync(filePath);
    
    // 如果存储桶是私有的，返回签名URL（有效期1小时）
    // 如果存储桶是公共读，可以直接使用result.url
    // 为了兼容两种情况，我们使用签名URL
    const signedUrl = ossClient.signatureUrl(fileName, { expires: 3600 });
    return signedUrl;
  } catch (error) {
    // 如果上传失败，也删除临时文件
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    throw error;
  }
}

// 路由：上传图片
app.post('/api/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '没有上传文件' });
    }

    const filePath = req.file.path;
    // 处理中文文件名，确保正确编码
    const originalName = req.file.originalname;
    const safeFileName = Buffer.from(originalName, 'latin1').toString('utf8');
    const fileName = `images/${Date.now()}-${safeFileName}`;

    let imageUrl;
    if (ossClient) {
      // 上传到OSS
      imageUrl = await uploadToOSS(filePath, fileName);
    } else {
      // 如果没有配置OSS，返回本地文件路径（仅用于测试）
      // 对文件名进行URL编码
      const encodedFilename = encodeURIComponent(req.file.filename);
      imageUrl = `/uploads/${encodedFilename}`;
    }

    res.json({
      success: true,
      url: imageUrl,
      filename: safeFileName, // 返回正确的文件名
      size: req.file.size
    });
  } catch (error) {
    console.error('上传错误:', error);
    res.status(500).json({ 
      error: '上传失败', 
      message: error.message 
    });
  }
});

// 路由：获取上传的图片列表（仅本地文件）
app.get('/api/images', async (req, res) => {
  try {
    if (ossClient) {
      // 如果使用OSS，可以列出OSS中的文件
      const result = await ossClient.list({
        prefix: 'images/',
        'max-keys': 100
      });
      const images = result.objects.map(obj => {
        // 从完整路径中提取文件名
        const fileName = obj.name.split('/').pop();
        // 解码文件名以正确显示中文
        let displayName = fileName;
        try {
          // 尝试解码文件名
          displayName = decodeURIComponent(fileName);
        } catch (e) {
          // 如果解码失败，使用原始文件名
          displayName = fileName;
        }
        
        // 使用签名URL访问（支持私有存储桶）
        // 签名URL有效期1小时（3600秒）
        const signedUrl = ossClient.signatureUrl(obj.name, { expires: 3600 });
        
        return {
          url: signedUrl, // 使用签名URL
          name: displayName, // 显示解码后的文件名
          fullPath: obj.name, // 保存完整路径用于删除
          size: obj.size,
          lastModified: obj.lastModified
        };
      });
      res.json({ success: true, images });
    } else {
      // 本地文件列表
      const uploadDir = 'uploads';
      if (!fs.existsSync(uploadDir)) {
        return res.json({ success: true, images: [] });
      }
      
      const files = fs.readdirSync(uploadDir);
      const images = files
        .filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
        .map(file => {
          // 对文件名进行URL编码，用于URL访问
          // 注意：encodeURIComponent会编码所有特殊字符，包括中文
          const encodedFile = encodeURIComponent(file);
          // 验证文件是否存在
          const filePath = path.join(uploadDir, file);
          const fileExists = fs.existsSync(filePath);
          
          if (!fileExists) {
            console.warn('文件不存在但出现在列表中:', filePath);
          }
          
          return {
            url: `/uploads/${encodedFile}`,
            name: file, // 显示原始文件名
            fullPath: file, // 保存完整路径用于删除
            size: fs.statSync(filePath).size
          };
        });
      
      res.json({ success: true, images });
    }
  } catch (error) {
    console.error('获取图片列表错误:', error);
    res.status(500).json({ 
      error: '获取图片列表失败', 
      message: error.message 
    });
  }
});

// 路由：删除图片
app.delete('/api/images/:filename', async (req, res) => {
  try {
    // 解码文件名
    const filename = decodeURIComponent(req.params.filename);
    
    if (ossClient) {
      // 从OSS删除，需要找到完整路径
      // 先列出文件找到完整路径
      const result = await ossClient.list({
        prefix: 'images/',
        'max-keys': 1000
      });
      const file = result.objects.find(obj => obj.name.split('/').pop() === filename);
      if (file) {
        await ossClient.delete(file.name);
        res.json({ success: true, message: '删除成功' });
      } else {
        res.status(404).json({ error: '文件不存在' });
      }
    } else {
      // 删除本地文件
      const filePath = path.join('uploads', filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        res.json({ success: true, message: '删除成功' });
      } else {
        res.status(404).json({ error: '文件不存在' });
      }
    }
  } catch (error) {
    console.error('删除错误:', error);
    res.status(500).json({ 
      error: '删除失败', 
      message: error.message 
    });
  }
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    ossConfigured: !!ossClient,
    timestamp: new Date().toISOString()
  });
});

// 测试文件访问（用于调试）
app.get('/api/test-file/:filename', (req, res) => {
  try {
    const filename = decodeURIComponent(req.params.filename);
    const filePath = path.join(__dirname, 'uploads', filename);
    const exists = fs.existsSync(filePath);
    
    res.json({
      filename: filename,
      encodedFilename: encodeURIComponent(filename),
      filePath: filePath,
      exists: exists,
      __dirname: __dirname
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 启动服务器
app.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log(`服务器运行在 ${url}`);
  console.log(`OSS配置状态: ${ossClient ? '已配置' : '未配置（使用本地存储）'}`);
  
  // 自动打开浏览器（跨平台兼容）
  const start = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${start} ${url}`, (error) => {
    if (error) {
      console.log('无法自动打开浏览器，请手动访问:', url);
    }
  });
});

