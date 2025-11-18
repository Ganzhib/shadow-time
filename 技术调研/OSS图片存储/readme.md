# OSS图片存储系统

一个基于 Node.js Express 和原生 JavaScript 的前后端分离的图片存储管理系统，支持上传图片到阿里云OSS或本地存储。

## 功能特性

- 📸 图片上传（支持拖拽上传）
- 🖼️ 图片预览和管理
- ☁️ 支持阿里云OSS存储
- 💾 支持本地文件存储（开发模式）
- 🗑️ 图片删除功能
- 🔗 图片链接复制
- 📱 响应式设计，支持移动端

## 上传成功如下图：

![1763487705244](image/readme/1763487705244.png)

## 技术栈

### 后端

- Node.js
- Express.js
- Multer (文件上传处理)
- ali-oss (阿里云OSS SDK)
- dotenv (环境变量管理)

### 前端

- 原生 HTML5
- 原生 JavaScript (ES6+)
- CSS3 (响应式设计)

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量（可选）

创建 `.env` 文件（参考 `env.example`）：

```env
# 服务器端口
PORT=3000

# 阿里云OSS配置（可选，如果不配置则使用本地存储）
OSS_REGION=oss-cn-hangzhou
OSS_ACCESS_KEY_ID=your_access_key_id
OSS_ACCESS_KEY_SECRET=your_access_key_secret
OSS_BUCKET=your_bucket_name
```

**📖 详细配置指南**：请查看 [阿里云OSS配置指南.md](./阿里云OSS配置指南.md) 了解如何获取这些配置信息。

**注意**：如果不配置OSS，系统会自动使用本地存储模式，上传的图片会保存在 `uploads/` 目录中。

### 3. 启动服务器

```bash
npm start
```

或者使用开发模式（需要安装 nodemon）：

```bash
npm run dev
```

### 4. 访问应用

打开浏览器访问：`http://localhost:3000`

## 项目结构

```
OSS图片存储/
├── public/              # 前端静态文件
│   ├── index.html      # 主页面
│   ├── style.css       # 样式文件
│   └── app.js          # 前端JavaScript逻辑
├── uploads/            # 本地存储目录（自动创建）
├── server.js           # Express服务器
├── package.json        # 项目配置和依赖
├── .env.example        # 环境变量示例
├── .gitignore          # Git忽略文件
└── readme.md           # 项目说明文档
```

## API接口

### 上传图片

- **POST** `/api/upload`
- Content-Type: `multipart/form-data`
- 参数: `image` (文件)
- 返回: `{ success: true, url: "...", filename: "...", size: ... }`

### 获取图片列表

- **GET** `/api/images`
- 返回: `{ success: true, images: [...] }`

### 删除图片

- **DELETE** `/api/images/:filename`
- 返回: `{ success: true, message: "删除成功" }`

### 健康检查

- **GET** `/api/health`
- 返回: `{ status: "ok", ossConfigured: true/false, timestamp: "..." }`

## 使用说明

1. **上传图片**：

   - 点击上传区域或"选择图片"按钮选择文件
   - 或者直接拖拽图片到上传区域
   - 支持多文件上传
   - 支持格式：JPG, PNG, GIF, WEBP
   - 最大文件大小：10MB
2. **查看图片**：

   - 在图片库中点击任意图片可预览大图
   - 查看图片信息和大小
3. **管理图片**：

   - 在预览模式下可以删除图片
   - 可以复制图片链接
4. **刷新列表**：

   - 点击"刷新列表"按钮更新图片库

## 注意事项

- 如果使用OSS存储，请确保OSS配置正确且有相应权限
- 本地存储模式下，`uploads/` 目录会在首次上传时自动创建
- 上传到OSS的图片会自动删除本地临时文件
- 建议在生产环境中使用OSS等云存储服务

## 开发说明

- 前端使用原生JavaScript，无需构建工具
- 后端使用Express提供RESTful API
- 支持CORS跨域请求
- 文件上传使用Multer中间件处理
