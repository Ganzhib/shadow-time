const express = require('express');
const multer = require('multer');
const OSS = require('ali-oss');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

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
    const result = await ossClient.put(fileName, filePath);
    // 删除本地临时文件
    fs.unlinkSync(filePath);
    return result.url;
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
    const fileName = `images/${Date.now()}-${req.file.originalname}`;

    let imageUrl;
    if (ossClient) {
      // 上传到OSS
      imageUrl = await uploadToOSS(filePath, fileName);
    } else {
      // 如果没有配置OSS，返回本地文件路径（仅用于测试）
      imageUrl = `/uploads/${req.file.filename}`;
    }

    res.json({
      success: true,
      url: imageUrl,
      filename: req.file.originalname,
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
      const images = result.objects.map(obj => ({
        url: `https://${process.env.OSS_BUCKET}.${process.env.OSS_REGION}.aliyuncs.com/${obj.name}`,
        name: obj.name,
        size: obj.size,
        lastModified: obj.lastModified
      }));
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
        .map(file => ({
          url: `/uploads/${file}`,
          name: file,
          size: fs.statSync(path.join(uploadDir, file)).size
        }));
      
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
    const filename = req.params.filename;
    
    if (ossClient) {
      // 从OSS删除
      await ossClient.delete(`images/${filename}`);
      res.json({ success: true, message: '删除成功' });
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

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`OSS配置状态: ${ossClient ? '已配置' : '未配置（使用本地存储）'}`);
});

