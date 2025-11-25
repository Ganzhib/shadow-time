# API 请求调试指南

## 问题描述

时间轴和日历仍然无法请求到数据。

## 已完成的修复

✅ 所有 API 端点路径已添加 `/api` 前缀
✅ 后端路由配置正确
✅ 移动端配置文件正确

## 调试步骤

### 1. 检查后端服务器是否运行

```bash
# 在 backend 目录下
cd backend
npm run dev
```

确认后端服务器在 `http://localhost:4000` 上运行。

### 2. 检查移动端配置

查看 `mobile/.env` 文件：

```properties
# 确认这些配置
EXPO_PUBLIC_API_URL=http://localhost:4000
EXPO_PUBLIC_USE_MOCK=false
EXPO_PUBLIC_REQUIRE_AUTH=false
```

**重要：** 修改 `.env` 文件后，必须重启 Expo 开发服务器！

```bash
# 停止当前服务器 (Ctrl+C)
# 然后重新启动
cd mobile
npm run dev
```

### 3. 查看控制台日志

现在已经添加了详细的调试日志，查看移动端控制台输出：

```
[Config] API URL: http://localhost:4000/api/diaries/timeline
[HTTP Client] Request: {
  method: 'GET',
  url: 'http://localhost:4000/api/diaries/timeline',
  endpoint: '/api/diaries/timeline',
  params: {...},
  hasBody: false,
  requireAuth: false,
  hasToken: false,
  hasUserId: false
}
[HTTP Client] Response: {
  status: 200,
  ok: true,
  url: 'http://localhost:4000/api/diaries/timeline'
}
```

### 4. 测试后端 API

使用 curl 或 Postman 测试后端 API 是否正常：

```bash
# 测试健康检查
curl http://localhost:4000/health

# 测试时间轴 API（需要 x-user-id 头）
curl -H "x-user-id: test-user-id" http://localhost:4000/api/diaries/timeline

# 测试日历 API
curl -H "x-user-id: test-user-id" "http://localhost:4000/api/diaries/calendar?year=2025&month=1"
```

### 5. 检查网络连接

#### Android 模拟器

Android 模拟器需要使用特殊的 IP 地址：

```properties
# mobile/.env
EXPO_PUBLIC_API_URL=http://10.0.2.2:4000
```

#### iOS 模拟器

iOS 模拟器可以使用 localhost：

```properties
# mobile/.env
EXPO_PUBLIC_API_URL=http://localhost:4000
```

#### 真机测试

真机需要使用电脑的局域网 IP：

```properties
# mobile/.env
# 替换为你电脑的实际 IP 地址
EXPO_PUBLIC_API_URL=http://192.168.1.100:4000
```

查找电脑 IP：
- Windows: `ipconfig`
- Mac/Linux: `ifconfig` 或 `ip addr`

### 6. 检查防火墙

确保防火墙允许端口 4000 的连接：

**Windows:**
```powershell
# 添加防火墙规则
netsh advfirewall firewall add rule name="Node.js Server" dir=in action=allow protocol=TCP localport=4000
```

**Mac:**
系统偏好设置 -> 安全性与隐私 -> 防火墙 -> 防火墙选项 -> 允许 Node

### 7. 检查 Mock 模式

确认应用确实使用了真实 API 而不是 Mock 数据：

```typescript
// 在移动端代码中添加日志
import { shouldUseMock } from './services/config';

console.log('Diary API using mock:', shouldUseMock('diary'));
console.log('Config:', config);
```

应该输出：
```
Diary API using mock: false
```

### 8. 检查认证配置

如果 `EXPO_PUBLIC_REQUIRE_AUTH=true`，确保：

1. 用户已登录
2. Token 和 User ID 已保存到 SecureStore
3. 请求头包含认证信息

查看日志中的 `hasToken` 和 `hasUserId` 字段。

### 9. 检查数据库

确认数据库中有数据：

```sql
-- 连接到 Supabase 或本地数据库
SELECT * FROM diaries LIMIT 10;
```

如果没有数据，运行种子脚本：

```bash
cd backend
npm run seed
```

## 常见问题

### 问题 1: Network request failed

**原因：** 无法连接到后端服务器

**解决方案：**
1. 确认后端服务器正在运行
2. 检查 API URL 配置
3. 检查防火墙设置
4. 如果使用模拟器，使用正确的 IP 地址

### 问题 2: 401 Unauthorized

**原因：** 认证失败

**解决方案：**
1. 设置 `EXPO_PUBLIC_REQUIRE_AUTH=false` 进行测试
2. 或者确保用户已登录并且 token 有效

### 问题 3: 404 Not Found

**原因：** API 路径错误

**解决方案：**
1. 检查端点路径是否包含 `/api` 前缀
2. 检查后端路由配置
3. 查看控制台日志中的完整 URL

### 问题 4: 返回空数组

**原因：** 数据库中没有数据

**解决方案：**
1. 运行种子脚本添加测试数据
2. 或者手动创建一些日记

### 问题 5: CORS 错误

**原因：** 跨域请求被阻止

**解决方案：**
- 这通常不是问题，因为 React Native 不受 CORS 限制
- 如果在 Web 上测试，需要配置后端 CORS

## 调试清单

- [ ] 后端服务器正在运行
- [ ] `.env` 文件配置正确
- [ ] 重启了 Expo 开发服务器
- [ ] 查看了控制台日志
- [ ] 测试了后端 API（使用 curl）
- [ ] 检查了网络连接和 IP 地址
- [ ] 检查了防火墙设置
- [ ] 确认使用真实 API（不是 Mock）
- [ ] 数据库中有测试数据

## 下一步

如果以上步骤都完成了但仍然有问题，请提供：

1. 移动端控制台的完整日志
2. 后端服务器的日志
3. 使用 curl 测试的结果
4. 网络配置信息（模拟器/真机，IP 地址等）

这将帮助进一步诊断问题。
