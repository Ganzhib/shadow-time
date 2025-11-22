# Shadow-Time Web 端故障排除

## 🐛 常见问题

### 问题 1: GET / 500 错误

**症状**: 访问主页时出现 500 错误

**原因**: 
- ECharts 服务端渲染问题
- 组件导入错误
- 依赖未安装

**解决方案**:

1. **检查依赖是否安装**
```bash
cd web
npm install
```

2. **清除缓存**
```bash
rm -rf .next
npm run dev
```

3. **检查 ECharts 导入**
确保使用了 `dynamic` 导入：
```tsx
import dynamic from "next/dynamic";
const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });
```

### 问题 2: 组件未找到

**症状**: Module not found 错误

**解决方案**:
```bash
# 检查文件路径是否正确
# 确保所有组件文件都已创建
```

### 问题 3: 样式不生效

**症状**: Tailwind 样式不显示

**解决方案**:
```bash
# 重启开发服务器
npm run dev
```

### 问题 4: TypeScript 错误

**症状**: 类型错误

**解决方案**:
```bash
# 运行类型检查
npm run typecheck

# 如果有错误，根据提示修复
```

## 🔧 调试步骤

### 1. 检查控制台
打开浏览器开发者工具，查看控制台错误信息

### 2. 检查网络请求
查看 Network 标签，确认请求状态

### 3. 检查服务器日志
查看终端中的 Next.js 服务器日志

### 4. 清除缓存
```bash
# 清除 Next.js 缓存
rm -rf .next

# 清除 node_modules
rm -rf node_modules
npm install
```

## ✅ 验证清单

- [ ] 依赖已安装 (`npm install`)
- [ ] 开发服务器正在运行 (`npm run dev`)
- [ ] 端口 3000 未被占用
- [ ] 所有组件文件都已创建
- [ ] ECharts 使用 dynamic 导入
- [ ] TypeScript 无错误

## 🚀 快速修复

如果遇到问题，尝试以下步骤：

```bash
# 1. 停止开发服务器 (Ctrl+C)

# 2. 清除缓存
rm -rf .next

# 3. 重新安装依赖
rm -rf node_modules package-lock.json
npm install

# 4. 重启开发服务器
npm run dev
```

## 📝 已知问题

### ECharts SSR 问题
**问题**: ECharts 不支持服务端渲染
**解决**: 使用 `dynamic` 导入并设置 `ssr: false`

### Framer Motion 警告
**问题**: 可能出现 hydration 警告
**解决**: 正常现象，不影响功能

## 💡 获取帮助

如果以上方法都无法解决问题：

1. 查看完整错误信息
2. 检查 [Next.js 文档](https://nextjs.org/docs)
3. 查看 [ECharts 文档](https://echarts.apache.org/)
4. 提交 Issue 并附上错误日志

---

更新时间：2025-11-22
