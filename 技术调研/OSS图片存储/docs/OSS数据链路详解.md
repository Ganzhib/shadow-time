# OSS 数据链路详解

## 📋 目录

- [概述](#概述)
- [OSS 客户端初始化](#oss-客户端初始化)
- [数据流程总览](#数据流程总览)
- [详细数据链路](#详细数据链路)
  - [1. 图片上传流程](#1-图片上传流程)
  - [2. 图片列表查询流程](#2-图片列表查询流程)
  - [3. 图片访问流程（代理路由）](#3-图片访问流程代理路由)
  - [4. 图片删除流程](#4-图片删除流程)
- [代码位置索引](#代码位置索引)
- [关键 API 说明](#关键-api-说明)
- [数据流转图](#数据流转图)

---

## 概述

本文档详细说明 OSS（阿里云对象存储服务）在整个系统中的完整数据链路，包括：

- **初始化**：OSS 客户端的创建和配置
- **上传**：从浏览器到 OSS 的完整上传流程
- **查询**：从 OSS 获取图片列表的流程
- **访问**：通过代理路由访问 OSS 图片的流程
- **删除**：从 OSS 删除图片的流程

每个流程都包含详细的步骤说明、代码位置、数据格式和流程图。

---

## OSS 客户端初始化

### 代码位置

**文件：** `server.js`  
**行号：** 230-239

### 初始化流程

```javascript
// 1. 检查环境变量
if (process.env.OSS_REGION && process.env.OSS_ACCESS_KEY_ID) {
  // 2. 创建 OSS 客户端实例
  ossClient = new OSS({
    region: process.env.OSS_REGION,           // OSS 区域
    accessKeyId: process.env.OSS_ACCESS_KEY_ID,      // 访问密钥 ID
    accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET, // 访问密钥 Secret
    bucket: process.env.OSS_BUCKET           // 存储桶名称
  });
}
```

### 环境变量配置

```env
OSS_REGION=oss-cn-hangzhou
OSS_ACCESS_KEY_ID=your_access_key_id
OSS_ACCESS_KEY_SECRET=your_access_key_secret
OSS_BUCKET=your_bucket_name
```

### 初始化结果

- **成功**：`ossClient` 不为 `null`，可以使用 OSS 功能
- **失败**：`ossClient` 为 `null`，系统使用本地存储模式

### 流程图

```
┌─────────────────┐
│  启动服务器      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 读取环境变量     │
│ .env 文件       │
└────────┬────────┘
         │
         ├─ 有 OSS 配置？
         │
         ├─ 是 → 创建 ossClient
         │        └─ new OSS({...})
         │
         └─ 否 → ossClient = null
                  └─ 使用本地存储
```

---

## 数据流程总览

```
┌─────────────┐
│   浏览器     │
└──────┬──────┘
       │
       │ HTTP 请求
       ▼
┌─────────────────┐
│  Express 服务器  │
│  ┌───────────┐  │
│  │ API 路由  │  │
│  └─────┬─────┘  │
│        │        │
│        ▼        │
│  ┌───────────┐ │
│  │ ossClient │ │ ← OSS SDK
│  └─────┬─────┘ │
└────────┼────────┘
         │
         │ HTTPS 请求
         ▼
┌─────────────┐
│  阿里云 OSS   │
└─────────────┘
```

---

## 详细数据链路

### 1. 图片上传流程

#### 流程概述

用户通过浏览器上传图片 → 服务器接收 → 保存到本地临时文件 → 上传到 OSS → 删除临时文件 → 返回固定 URL

#### 详细步骤

**步骤 1：浏览器上传请求**

**位置：** `public/app.js` (230-283行)

```javascript
// 前端代码
const formData = new FormData();
formData.append('image', file);

xhr.open('POST', 'http://localhost:3000/api/upload');
xhr.send(formData);
```

**数据格式：**
- **请求方法：** POST
- **请求路径：** `/api/upload`
- **Content-Type：** `multipart/form-data`
- **请求体：** FormData（包含图片文件）

---

**步骤 2：服务器接收文件**

**位置：** `server.js` (314-351行)

```javascript
app.post('/api/upload', upload.single('image'), async (req, res) => {
  // multer 中间件处理文件上传
  // 文件保存到本地临时目录：uploads/
  const filePath = req.file.path;  // 例如：uploads/image-1234567890-987654321.jpg
  const originalName = req.file.originalname;
});
```

**处理过程：**
1. `multer` 中间件接收文件
2. 文件保存到本地 `uploads/` 目录
3. 生成唯一文件名：`image-{timestamp}-{random}.jpg`
4. 处理中文文件名编码

**数据状态：**
- 文件已保存到本地临时目录
- `req.file.path`：本地文件路径
- `req.file.originalname`：原始文件名
- `req.file.size`：文件大小

---

**步骤 3：准备 OSS 文件路径**

**位置：** `server.js` (321-325行)

```javascript
// 处理中文文件名
const safeFileName = Buffer.from(originalName, 'latin1').toString('utf8');
// 生成 OSS 文件路径
const fileName = `images/${Date.now()}-${safeFileName}`;
// 例如：images/1735123456789-测试图片.jpg
```

**数据转换：**
- 原始文件名：`测试图片.jpg`（可能编码错误）
- 安全文件名：`测试图片.jpg`（正确 UTF-8 编码）
- OSS 路径：`images/1735123456789-测试图片.jpg`

---

**步骤 4：调用上传函数**

**位置：** `server.js` (328-330行)

```javascript
if (ossClient) {
  imageUrl = await uploadToOSS(filePath, fileName);
}
```

**函数调用：**
- **函数名：** `uploadToOSS(filePath, fileName)`
- **参数：**
  - `filePath`：本地临时文件路径
  - `fileName`：OSS 文件路径

---

**步骤 5：上传到 OSS**

**位置：** `server.js` (274-312行)

```javascript
async function uploadToOSS(filePath, fileName) {
  // 1. 确定 Content-Type
  const ext = path.extname(fileName).toLowerCase();
  const contentType = contentTypeMap[ext] || 'application/octet-stream';
  
  // 2. 上传文件到 OSS
  const result = await ossClient.put(fileName, filePath, {
    headers: {
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Type': contentType
    }
  });
  
  // 3. 删除本地临时文件
  fs.unlinkSync(filePath);
  
  // 4. 返回固定的代理 URL
  return `/oss-proxy/${encodeURIComponent(fileName)}`;
}
```

**OSS API 调用：**

```javascript
ossClient.put(fileName, filePath, options)
```

**参数说明：**
- `fileName`：OSS 中的文件路径（Key）
- `filePath`：本地文件路径
- `options.headers`：HTTP 头信息

**OSS 响应：**
```javascript
{
  name: 'images/1735123456789-测试图片.jpg',
  url: 'https://bucket.oss-cn-hangzhou.aliyuncs.com/images/1735123456789-测试图片.jpg',
  res: {
    status: 200,
    headers: { ... }
  }
}
```

**数据流转：**
```
本地文件 (uploads/image-xxx.jpg)
    ↓
读取文件内容
    ↓
OSS SDK 加密签名
    ↓
HTTPS 请求到阿里云 OSS
    ↓
OSS 存储文件
    ↓
返回上传结果
```

---

**步骤 6：删除临时文件并返回 URL**

**位置：** `server.js` (299-304行)

```javascript
// 删除本地临时文件
fs.unlinkSync(filePath);

// 返回固定的代理 URL
return `/oss-proxy/${encodeURIComponent(fileName)}`;
```

**返回数据：**
- **URL 格式：** `/oss-proxy/images/1735123456789-测试图片.jpg`
- **特点：** 固定 URL，不包含签名参数，可以缓存

---

**步骤 7：返回响应给浏览器**

**位置：** `server.js` (338-343行)

```javascript
res.json({
  success: true,
  url: imageUrl,           // /oss-proxy/images/xxx.jpg
  filename: safeFileName,  // 测试图片.jpg
  size: req.file.size      // 文件大小（字节）
});
```

**响应格式：**
```json
{
  "success": true,
  "url": "/oss-proxy/images/1735123456789-测试图片.jpg",
  "filename": "测试图片.jpg",
  "size": 102400
}
```

---

**步骤 8：前端处理响应**

**位置：** `public/app.js` (257-261行)

```javascript
xhr.addEventListener('load', () => {
  if (xhr.status === 200) {
    const response = JSON.parse(xhr.responseText);
    showToast(`上传成功: ${file.name}`, 'success');
    loadImages(); // 刷新图片列表
  }
});
```

---

#### 完整流程图

```
┌─────────────┐
│   浏览器     │
│  选择文件    │
└──────┬──────┘
       │
       │ POST /api/upload
       │ FormData (文件)
       ▼
┌─────────────────┐
│  Express 服务器  │
│  multer 接收    │
│  保存到本地      │
│  uploads/xxx.jpg│
└──────┬──────────┘
       │
       │ uploadToOSS()
       ▼
┌─────────────────┐
│  ossClient.put() │
│  读取本地文件    │
│  设置缓存头      │
└──────┬──────────┘
       │
       │ HTTPS PUT
       │ 文件内容
       ▼
┌─────────────┐
│  阿里云 OSS   │
│  存储文件     │
└──────┬───────┘
       │
       │ 返回结果
       ▼
┌─────────────────┐
│  删除临时文件    │
│  生成代理 URL    │
│  /oss-proxy/... │
└──────┬──────────┘
       │
       │ JSON 响应
       ▼
┌─────────────┐
│   浏览器     │
│  显示成功    │
│  刷新列表    │
└─────────────┘
```

---

### 2. 图片列表查询流程

#### 流程概述

浏览器请求图片列表 → 服务器查询 OSS → 获取文件列表 → 生成代理 URL → 返回给浏览器

#### 详细步骤

**步骤 1：浏览器请求列表**

**位置：** `public/app.js` (115-132行)

```javascript
async function loadImages() {
  const response = await fetch('http://localhost:3000/api/images');
  const data = await response.json();
  // ...
}
```

**请求信息：**
- **方法：** GET
- **路径：** `/api/images`
- **参数：** 无

---

**步骤 2：服务器处理请求**

**位置：** `server.js` (354-427行)

```javascript
app.get('/api/images', async (req, res) => {
  if (ossClient) {
    // 使用 OSS 查询
  } else {
    // 使用本地文件系统查询
  }
});
```

---

**步骤 3：查询 OSS 文件列表**

**位置：** `server.js` (357-361行)

```javascript
const result = await ossClient.list({
  prefix: 'images/',    // 只查询 images/ 目录下的文件
  'max-keys': 100       // 最多返回 100 个文件
});
```

**OSS API 调用：**

```javascript
ossClient.list(options)
```

**参数说明：**
- `prefix`：文件路径前缀，只列出匹配的文件
- `max-keys`：返回的最大文件数量

**OSS 响应：**
```javascript
{
  objects: [
    {
      name: 'images/1735123456789-测试图片.jpg',
      size: 102400,
      lastModified: '2025-01-20T10:30:00.000Z',
      etag: '"d41d8cd98f00b204e9800998ecf8427e"'
    },
    // ... 更多文件
  ],
  prefixes: [],  // 子目录（如果有）
  isTruncated: false
}
```

**数据流转：**
```
Express 服务器
    ↓
ossClient.list()
    ↓
HTTPS GET 请求
    ↓
阿里云 OSS API
    ↓
返回文件列表 JSON
    ↓
解析响应数据
```

---

**步骤 4：处理文件列表数据**

**位置：** `server.js` (362-386行)

```javascript
const images = result.objects.map(obj => {
  // 1. 提取文件名
  const fileName = obj.name.split('/').pop();
  // 例如：1735123456789-测试图片.jpg
  
  // 2. 解码文件名（处理中文）
  let displayName = fileName;
  try {
    displayName = decodeURIComponent(fileName);
  } catch (e) {
    displayName = fileName;
  }
  
  // 3. 生成固定的代理 URL
  const proxyUrl = `/oss-proxy/${encodeURIComponent(obj.name)}`;
  // 例如：/oss-proxy/images%2F1735123456789-%E6%B5%8B%E8%AF%95%E5%9B%BE%E7%89%87.jpg
  
  // 4. 返回图片信息
  return {
    url: proxyUrl,
    name: displayName,
    fullPath: obj.name,
    size: obj.size,
    lastModified: obj.lastModified
  };
});
```

**数据转换：**

| OSS 数据 | 处理后数据 |
|---------|-----------|
| `obj.name` | `images/1735123456789-测试图片.jpg` |
| `obj.name.split('/').pop()` | `1735123456789-测试图片.jpg` |
| `displayName` | `1735123456789-测试图片.jpg`（正确显示中文） |
| `proxyUrl` | `/oss-proxy/images%2F1735123456789-%E6%B5%8B%E8%AF%95%E5%9B%BE%E7%89%87.jpg` |

---

**步骤 5：返回响应**

**位置：** `server.js` (387行)

```javascript
res.json({ success: true, images });
```

**响应格式：**
```json
{
  "success": true,
  "images": [
    {
      "url": "/oss-proxy/images%2F1735123456789-%E6%B5%8B%E8%AF%95%E5%9B%BE%E7%89%87.jpg",
      "name": "1735123456789-测试图片.jpg",
      "fullPath": "images/1735123456789-测试图片.jpg",
      "size": 102400,
      "lastModified": "2025-01-20T10:30:00.000Z"
    }
  ]
}
```

---

**步骤 6：前端渲染图片列表**

**位置：** `public/app.js` (135-177行)

```javascript
function renderGallery(images) {
  images.forEach(image => {
    const img = document.createElement('img');
    img.src = image.url;  // /oss-proxy/images/xxx.jpg
    // ...
  });
}
```

---

#### 完整流程图

```
┌─────────────┐
│   浏览器     │
│  GET /api/  │
│   images    │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  Express 服务器  │
│  app.get('/api/ │
│   images')      │
└──────┬──────────┘
       │
       │ ossClient.list()
       │ { prefix: 'images/' }
       ▼
┌─────────────┐
│  阿里云 OSS   │
│  查询文件列表  │
└──────┬───────┘
       │
       │ 返回文件列表
       │ [{ name, size, ... }]
       ▼
┌─────────────────┐
│  处理文件列表    │
│  生成代理 URL    │
│  /oss-proxy/... │
└──────┬──────────┘
       │
       │ JSON 响应
       ▼
┌─────────────┐
│   浏览器     │
│  渲染图片列表  │
└─────────────┘
```

---

### 3. 图片访问流程（代理路由）

#### 流程概述

浏览器请求图片 → 代理路由接收 → 检查缓存 → 从 OSS 获取文件 → 设置缓存头 → 返回给浏览器

#### 详细步骤

**步骤 1：浏览器请求图片**

**位置：** `public/app.js` (151-152行)

```html
<img src="/oss-proxy/images/1735123456789-测试图片.jpg" />
```

**请求信息：**
- **方法：** GET
- **路径：** `/oss-proxy/images/1735123456789-测试图片.jpg`
- **请求头：** 可能包含 `If-None-Match` 和 `If-Modified-Since`（缓存相关）

---

**步骤 2：代理路由接收请求**

**位置：** `server.js` (38-117行)

```javascript
app.get('/oss-proxy/*', async (req, res) => {
  // 1. 解析 OSS 文件路径
  const requestPath = req.path.replace(/^\/oss-proxy\//, '');
  const ossPath = decodeURIComponent(requestPath);
  // 例如：images/1735123456789-测试图片.jpg
});
```

**路径解析：**
- 请求路径：`/oss-proxy/images%2F1735123456789-%E6%B5%8B%E8%AF%95%E5%9B%BE%E7%89%87.jpg`
- 去掉前缀：`images%2F1735123456789-%E6%B5%8B%E8%AF%95%E5%9B%BE%E7%89%87.jpg`
- URL 解码：`images/1735123456789-测试图片.jpg`

---

**步骤 3：获取文件元信息**

**位置：** `server.js` (49-57行)

```javascript
const fileMeta = await ossClient.head(ossPath);
```

**OSS API 调用：**

```javascript
ossClient.head(ossPath)
```

**功能：** 获取文件的元信息，不下载文件内容

**OSS 响应：**
```javascript
{
  res: {
    status: 200,
    headers: {
      'content-type': 'image/jpeg',
      'content-length': '102400',
      'etag': '"d41d8cd98f00b204e9800998ecf8427e"',
      'last-modified': 'Wed, 20 Jan 2025 10:30:00 GMT',
      'x-oss-request-id': 'xxx'
    }
  }
}
```

**数据流转：**
```
Express 服务器
    ↓
ossClient.head(ossPath)
    ↓
HTTPS HEAD 请求
    ↓
阿里云 OSS API
    ↓
返回文件元信息（不包含文件内容）
```

---

**步骤 4：提取缓存信息**

**位置：** `server.js` (59-65行)

```javascript
const contentType = fileMeta.res.headers['content-type'];
const etag = fileMeta.res.headers.etag;
const lastModified = fileMeta.res.headers['last-modified'];
const lastModifiedTime = new Date(lastModified).getTime();
```

**提取的数据：**
- `contentType`：`image/jpeg`
- `etag`：`"d41d8cd98f00b204e9800998ecf8427e"`
- `lastModified`：`Wed, 20 Jan 2025 10:30:00 GMT`
- `lastModifiedTime`：`1735123456789`（时间戳）

---

**步骤 5：检查客户端缓存**

**位置：** `server.js` (67-84行)

```javascript
// 获取客户端缓存条件
const ifNoneMatch = req.headers['if-none-match'];
const ifModifiedSince = req.headers['if-modified-since'];

// ETag 比较
let etagMatch = false;
if (ifNoneMatch) {
  const clientEtag = ifNoneMatch.replace(/^"|"$/g, '');
  const serverEtag = etag.replace(/^"|"$/g, '');
  etagMatch = clientEtag === serverEtag;
}

// Last-Modified 比较
let lastModifiedMatch = false;
if (ifModifiedSince && !etagMatch) {
  const clientTime = new Date(ifModifiedSince).getTime();
  lastModifiedMatch = Math.abs(clientTime - lastModifiedTime) < 1000;
}
```

**缓存检查逻辑：**

| 情况 | 客户端请求头 | 服务器比较 | 结果 |
|------|------------|----------|------|
| 首次访问 | 无 | - | 需要下载 |
| 有缓存（ETag匹配） | `If-None-Match: "xxx"` | ETag 相同 | 返回 304 |
| 有缓存（时间匹配） | `If-Modified-Since: ...` | 时间相同 | 返回 304 |
| 缓存过期 | `If-None-Match: "yyy"` | ETag 不同 | 需要下载 |

---

**步骤 6：设置缓存响应头**

**位置：** `server.js` (86-90行)

```javascript
res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
res.setHeader('ETag', etag);
res.setHeader('Last-Modified', lastModified);
res.setHeader('Expires', new Date(Date.now() + 31536000000).toUTCString());
```

**响应头说明：**
- `Cache-Control: public, max-age=31536000, immutable`
  - `public`：允许所有缓存
  - `max-age=31536000`：缓存 1 年
  - `immutable`：文件不会改变
- `ETag`：文件唯一标识
- `Last-Modified`：最后修改时间
- `Expires`：过期时间

---

**步骤 7A：缓存命中，返回 304**

**位置：** `server.js` (92-97行)

```javascript
if (etagMatch || lastModifiedMatch) {
  res.setHeader('Content-Type', contentType);
  console.log(`[OSS缓存命中] ${ossPath} - 返回304`);
  return res.status(304).end();
}
```

**304 响应：**
- **状态码：** 304 Not Modified
- **响应体：** 无（不返回文件内容）
- **带宽节省：** 100%

---

**步骤 7B：缓存未命中，获取文件流**

**位置：** `server.js` (99-110行)

```javascript
// 从 OSS 获取文件流
const stream = await ossClient.getStream(ossPath);
res.setHeader('Content-Type', contentType);
console.log(`[OSS缓存未命中] ${ossPath} - 发送完整响应`);
stream.stream.pipe(res);
```

**OSS API 调用：**

```javascript
ossClient.getStream(ossPath)
```

**功能：** 获取文件的流对象，用于流式传输

**OSS 响应：**
```javascript
{
  stream: ReadableStream,  // Node.js 流对象
  res: {
    status: 200,
    headers: { ... }
  }
}
```

**流式传输：**
```
OSS 文件流
    ↓
stream.stream (ReadableStream)
    ↓
pipe() 管道传输
    ↓
res (Response 对象)
    ↓
HTTP 响应流
    ↓
浏览器接收
```

**数据流转：**
```
Express 服务器
    ↓
ossClient.getStream(ossPath)
    ↓
HTTPS GET 请求
    ↓
阿里云 OSS API
    ↓
返回文件流（流式传输）
    ↓
pipe() 到 HTTP 响应
    ↓
浏览器接收并显示
```

---

#### 完整流程图

```
┌─────────────┐
│   浏览器     │
│  GET /oss-  │
│  proxy/...  │
│  + If-None- │
│  Match      │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  代理路由        │
│  /oss-proxy/*   │
└──────┬──────────┘
       │
       │ 1. 解析路径
       │ 2. ossClient.head()
       │    获取元信息
       ▼
┌─────────────┐
│  阿里云 OSS   │
│  返回元信息    │
└──────┬───────┘
       │
       │ 3. 检查缓存
       │    ETag/Last-Modified
       ▼
┌─────────────────┐
│  缓存命中？      │
└──────┬──────────┘
       │
       ├─ 是 → 返回 304
       │        (无响应体)
       │
       └─ 否 → ossClient.getStream()
                └─ 流式传输文件
                    └─ 返回 200 + 文件内容
```

---

### 4. 图片删除流程

#### 流程概述

浏览器请求删除 → 服务器查询文件 → 从 OSS 删除 → 返回结果

#### 详细步骤

**步骤 1：浏览器请求删除**

**位置：** `public/app.js` (303-333行)

```javascript
const response = await fetch(`/api/images/${encodedFilename}`, {
  method: 'DELETE'
});
```

**请求信息：**
- **方法：** DELETE
- **路径：** `/api/images/{filename}`
- **参数：** 文件名（URL 编码）

---

**步骤 2：服务器处理删除请求**

**位置：** `server.js` (430-466行)

```javascript
app.delete('/api/images/:filename', async (req, res) => {
  const filename = decodeURIComponent(req.params.filename);
  
  if (ossClient) {
    // 从 OSS 删除
  } else {
    // 从本地删除
  }
});
```

---

**步骤 3：查询文件完整路径**

**位置：** `server.js` (437-442行)

```javascript
// 先列出文件找到完整路径
const result = await ossClient.list({
  prefix: 'images/',
  'max-keys': 1000
});

// 查找匹配的文件
const file = result.objects.find(obj => 
  obj.name.split('/').pop() === filename
);
```

**查询逻辑：**
- 列出 `images/` 目录下的所有文件
- 通过文件名匹配找到完整路径
- 例如：文件名 `1735123456789-测试图片.jpg` → 完整路径 `images/1735123456789-测试图片.jpg`

---

**步骤 4：删除 OSS 文件**

**位置：** `server.js` (443-444行)

```javascript
if (file) {
  await ossClient.delete(file.name);
}
```

**OSS API 调用：**

```javascript
ossClient.delete(fileName)
```

**参数说明：**
- `fileName`：OSS 中的完整文件路径（Key）

**OSS 响应：**
```javascript
{
  res: {
    status: 204,  // No Content（删除成功）
    headers: { ... }
  }
}
```

**数据流转：**
```
Express 服务器
    ↓
ossClient.delete(fileName)
    ↓
HTTPS DELETE 请求
    ↓
阿里云 OSS API
    ↓
删除文件
    ↓
返回 204 状态码
```

---

**步骤 5：返回删除结果**

**位置：** `server.js` (445-448行)

```javascript
if (file) {
  await ossClient.delete(file.name);
  res.json({ success: true, message: '删除成功' });
} else {
  res.status(404).json({ error: '文件不存在' });
}
```

**响应格式：**
```json
{
  "success": true,
  "message": "删除成功"
}
```

---

#### 完整流程图

```
┌─────────────┐
│   浏览器     │
│  DELETE     │
│  /api/images│
│  /{filename}│
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  Express 服务器  │
│  app.delete()   │
└──────┬──────────┘
       │
       │ 1. 解码文件名
       │ 2. ossClient.list()
       │    查找完整路径
       ▼
┌─────────────┐
│  阿里云 OSS   │
│  返回文件列表  │
└──────┬───────┘
       │
       │ 3. 匹配文件名
       │ 4. ossClient.delete()
       │    删除文件
       ▼
┌─────────────┐
│  阿里云 OSS   │
│  删除文件     │
└──────┬───────┘
       │
       │ 返回 204
       ▼
┌─────────────────┐
│  返回删除结果    │
│  { success: true }│
└──────┬──────────┘
       │
       │ JSON 响应
       ▼
┌─────────────┐
│   浏览器     │
│  显示删除成功  │
│  刷新列表    │
└─────────────┘
```

---

## 代码位置索引

### OSS 相关代码位置

| 功能 | 文件 | 行号 | 说明 |
|------|------|------|------|
| OSS 客户端初始化 | `server.js` | 230-239 | 创建 OSS 客户端实例 |
| 上传到 OSS | `server.js` | 274-312 | `uploadToOSS()` 函数 |
| 上传路由 | `server.js` | 314-351 | `POST /api/upload` |
| 代理路由 | `server.js` | 38-117 | `GET /oss-proxy/*` |
| 列表查询 | `server.js` | 354-427 | `GET /api/images` |
| 删除路由 | `server.js` | 430-466 | `DELETE /api/images/:filename` |
| 健康检查 | `server.js` | 469-475 | `GET /api/health` |

### 前端相关代码位置

| 功能 | 文件 | 行号 | 说明 |
|------|------|------|------|
| 上传文件 | `public/app.js` | 230-283 | `uploadSingleFile()` |
| 加载列表 | `public/app.js` | 115-132 | `loadImages()` |
| 渲染图片 | `public/app.js` | 135-177 | `renderGallery()` |
| 删除图片 | `public/app.js` | 303-333 | `deleteCurrentImage()` |

---

## 关键 API 说明

### OSS SDK API

#### 1. `ossClient.put(fileName, filePath, options)`

**功能：** 上传文件到 OSS

**参数：**
- `fileName` (string)：OSS 中的文件路径（Key）
- `filePath` (string)：本地文件路径
- `options` (object)：可选配置
  - `headers`：HTTP 头信息

**返回：** Promise，解析为上传结果对象

**示例：**
```javascript
const result = await ossClient.put(
  'images/test.jpg',
  './uploads/temp.jpg',
  {
    headers: {
      'Cache-Control': 'public, max-age=31536000',
      'Content-Type': 'image/jpeg'
    }
  }
);
```

---

#### 2. `ossClient.list(options)`

**功能：** 列出 OSS 中的文件

**参数：**
- `options` (object)：
  - `prefix` (string)：文件路径前缀
  - `max-keys` (number)：最大返回数量

**返回：** Promise，解析为文件列表对象

**示例：**
```javascript
const result = await ossClient.list({
  prefix: 'images/',
  'max-keys': 100
});
```

---

#### 3. `ossClient.head(fileName)`

**功能：** 获取文件元信息（不下载文件内容）

**参数：**
- `fileName` (string)：OSS 中的文件路径（Key）

**返回：** Promise，解析为文件元信息对象

**示例：**
```javascript
const fileMeta = await ossClient.head('images/test.jpg');
const contentType = fileMeta.res.headers['content-type'];
const etag = fileMeta.res.headers.etag;
```

---

#### 4. `ossClient.getStream(fileName)`

**功能：** 获取文件流对象（用于流式传输）

**参数：**
- `fileName` (string)：OSS 中的文件路径（Key）

**返回：** Promise，解析为流对象

**示例：**
```javascript
const stream = await ossClient.getStream('images/test.jpg');
stream.stream.pipe(res);  // 流式传输到 HTTP 响应
```

---

#### 5. `ossClient.delete(fileName)`

**功能：** 删除 OSS 中的文件

**参数：**
- `fileName` (string)：OSS 中的文件路径（Key）

**返回：** Promise，解析为删除结果对象

**示例：**
```javascript
await ossClient.delete('images/test.jpg');
```

---

## 数据流转图

### 完整系统架构

```
┌─────────────────────────────────────────────────────────┐
│                        浏览器层                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ 上传文件  │  │ 查看列表  │  │ 访问图片  │  │ 删除图片  │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘ │
└───────┼──────────────┼──────────────┼──────────────┼───────┘
        │              │              │              │
        │ HTTP         │ HTTP         │ HTTP         │ HTTP
        ▼              ▼              ▼              ▼
┌─────────────────────────────────────────────────────────┐
│                    Express 服务器层                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ POST     │  │ GET      │  │ GET      │  │ DELETE   │ │
│  │ /api/    │  │ /api/    │  │ /oss-    │  │ /api/    │ │
│  │ upload   │  │ images   │  │ proxy/*  │  │ images/  │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘ │
│       │             │              │              │       │
│       │             │              │              │       │
│       ▼             ▼              ▼              ▼       │
│  ┌──────────────────────────────────────────────────┐   │
│  │            OSS SDK (ossClient)                   │   │
│  │  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐        │   │
│  │  │ put()│  │list()│  │head()│  │delete│        │   │
│  │  │      │  │      │  │      │  │      │        │   │
│  │  │getStr│  │      │  │      │  │      │        │   │
│  │  │eam() │  │      │  │      │  │      │        │   │
│  │  └──┬───┘  └──┬───┘  └──┬───┘  └──┬───┘        │   │
│  └─────┼─────────┼──────────┼─────────┼────────────┘   │
└────────┼─────────┼──────────┼─────────┼─────────────────┘
         │         │          │         │
         │ HTTPS   │ HTTPS    │ HTTPS   │ HTTPS
         ▼         ▼          ▼         ▼
┌─────────────────────────────────────────────────────────┐
│                      阿里云 OSS                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ PUT      │  │ GET      │  │ HEAD     │  │ DELETE   │ │
│  │ 上传文件  │  │ 列表查询  │  │ 元信息   │  │ 删除文件  │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

## 总结

本文档详细说明了 OSS 在整个系统中的完整数据链路：

1. **初始化**：从环境变量创建 OSS 客户端
2. **上传**：从浏览器 → 服务器 → OSS 的完整流程
3. **查询**：从 OSS 获取文件列表并生成代理 URL
4. **访问**：通过代理路由实现缓存优化的图片访问
5. **删除**：从 OSS 删除文件的完整流程

每个流程都包含：
- 详细的步骤说明
- 代码位置索引
- 数据格式和转换
- 流程图和架构图
- API 调用说明

通过本文档，可以全面理解 OSS 在系统中的工作原理和数据流转过程。

---

**文档版本：** 1.0  
**最后更新：** 2025-01-20  
**作者：** 甘智斌

