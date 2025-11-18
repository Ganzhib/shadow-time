# 阿里云OSS配置获取指南

本指南将帮助您获取阿里云OSS的配置信息，用于填写 `.env` 文件。

## 需要获取的配置信息

在 `.env` 文件中需要配置以下4个参数：

1. **OSS_REGION** - OSS区域（如：oss-cn-hangzhou）
2. **OSS_ACCESS_KEY_ID** - 访问密钥ID
3. **OSS_ACCESS_KEY_SECRET** - 访问密钥Secret
4. **OSS_BUCKET** - OSS存储桶名称

---

## 步骤一：获取 AccessKey ID 和 Secret

### 方法1：通过控制台获取（推荐）

1. **登录阿里云控制台**
   - 访问：https://ecs.console.aliyun.com/
   - 使用您的阿里云账号登录

2. **进入AccessKey管理页面**
   - 鼠标悬停在右上角头像上
   - 点击 **"AccessKey管理"** 或 **"安全设置"**
   - 或者直接访问：https://usercenter.console.aliyun.com/#/manage/ak

3. **创建或查看AccessKey**
   - 如果已有AccessKey，可以直接查看
   - 如果没有，点击 **"创建AccessKey"**
   - 按照提示完成身份验证（可能需要手机验证码）

4. **保存AccessKey信息**
   - **AccessKey ID**：类似 `LTAI5t...` 的字符串
   - **AccessKey Secret**：类似 `xxx...` 的密钥（**只显示一次，请务必保存**）
   - ⚠️ **重要**：AccessKey Secret 只显示一次，请立即保存！

### 方法2：通过RAM用户创建（更安全，推荐生产环境）

1. **进入RAM访问控制**
   - 访问：https://ram.console.aliyun.com/
   - 点击左侧 **"用户"** → **"创建用户"**

2. **创建RAM用户**
   - 设置用户名和显示名称
   - 勾选 **"编程访问"**（自动创建AccessKey）
   - 点击 **"确定"**

3. **保存AccessKey**
   - 创建成功后，会显示 AccessKey ID 和 Secret
   - 请立即保存（Secret只显示一次）

4. **授权OSS权限**
   - 在用户列表中，点击刚创建的用户
   - 点击 **"添加权限"**
   - 选择 **"AliyunOSSFullAccess"**（OSS完全访问权限）
   - 或根据需要选择更细粒度的权限

---

## 步骤二：创建OSS存储桶（Bucket）

1. **进入OSS控制台**
   - 访问：https://oss.console.aliyun.com/
   - 或从阿里云控制台首页搜索 "OSS"

2. **创建Bucket**
   - 点击 **"创建Bucket"** 按钮
   - 填写Bucket信息：
     - **Bucket名称**：自定义（全局唯一，如：`my-image-storage`）
     - **地域**：选择离您最近的区域（如：华东1-杭州）
     - **存储类型**：标准存储（默认）
     - **读写权限**：建议选择 **"私有"**（更安全）或 **"公共读"**（图片可直接访问）
     - 其他选项保持默认即可

3. **记录Bucket信息**
   - **Bucket名称**：这就是 `OSS_BUCKET` 的值
   - **地域**：记录对应的区域代码（见下方区域对照表）

---

## 步骤三：获取区域代码（Region）

根据您创建Bucket时选择的地域，找到对应的区域代码：

| 地域名称 | Region代码 |
|---------|-----------|
| 华东1（杭州） | `oss-cn-hangzhou` |
| 华东2（上海） | `oss-cn-shanghai` |
| 华北1（青岛） | `oss-cn-qingdao` |
| 华北2（北京） | `oss-cn-beijing` |
| 华北3（张家口） | `oss-cn-zhangjiakou` |
| 华北5（呼和浩特） | `oss-cn-hohhot` |
| 华北6（乌兰察布） | `oss-cn-wulanchabu` |
| 华南1（深圳） | `oss-cn-shenzhen` |
| 华南2（河源） | `oss-cn-heyuan` |
| 华南3（广州） | `oss-cn-guangzhou` |
| 西南1（成都） | `oss-cn-chengdu` |
| 中国（香港） | `oss-cn-hongkong` |
| 美国西部1（硅谷） | `oss-us-west-1` |
| 美国东部1（弗吉尼亚） | `oss-us-east-1` |
| 亚太东南1（新加坡） | `oss-ap-southeast-1` |
| 亚太东南2（悉尼） | `oss-ap-southeast-2` |
| 亚太东南3（吉隆坡） | `oss-ap-southeast-3` |
| 亚太东南5（雅加达） | `oss-ap-southeast-5` |
| 亚太东北1（东京） | `oss-ap-northeast-1` |
| 亚太南部1（孟买） | `oss-ap-south-1` |
| 欧洲中部1（法兰克福） | `oss-eu-central-1` |
| 英国（伦敦） | `oss-eu-west-1` |
| 中东东部1（迪拜） | `oss-me-east-1` |

**如何查看您的Bucket区域代码：**
- 在OSS控制台的Bucket列表中，可以看到每个Bucket的地域信息
- 或者在Bucket的 **"概览"** 页面，查看 **"Endpoint"** 信息
- Endpoint格式：`https://your-bucket-name.oss-cn-hangzhou.aliyuncs.com`
- 其中 `oss-cn-hangzhou` 就是区域代码

---

## 步骤四：填写 .env 文件

1. **复制示例文件**
   ```bash
   # 在项目目录下
   copy env.example .env
   # 或使用 PowerShell
   Copy-Item env.example .env
   ```

2. **编辑 .env 文件**
   打开 `.env` 文件，填入您获取的信息：

   ```env
   # 服务器端口
   PORT=3000

   # 阿里云OSS配置
   OSS_REGION=oss-cn-hangzhou
   OSS_ACCESS_KEY_ID=LTAI5txxxxxxxxxxxxx
   OSS_ACCESS_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxx
   OSS_BUCKET=my-image-storage
   ```

3. **保存文件**
   - 确保 `.env` 文件在项目根目录下
   - ⚠️ **重要**：`.env` 文件已添加到 `.gitignore`，不会被提交到Git仓库

---

## 验证配置

1. **启动服务器**
   ```bash
   npm start
   ```

2. **查看控制台输出**
   - 如果看到 `OSS配置状态: 已配置`，说明配置成功
   - 如果看到 `OSS配置状态: 未配置（使用本地存储）`，请检查 `.env` 文件

3. **测试上传**
   - 访问 `http://localhost:3000`
   - 尝试上传一张图片
   - 如果成功，图片会存储到OSS中

---

## 常见问题

### Q1: AccessKey Secret 忘记了怎么办？
**A:** AccessKey Secret 只显示一次，如果忘记需要：
- 删除旧的AccessKey
- 创建新的AccessKey
- 更新 `.env` 文件

### Q2: 如何查看Bucket的读写权限？
**A:** 
- 进入OSS控制台
- 点击Bucket名称进入详情
- 在 **"权限管理"** → **"读写权限"** 中查看

### Q3: 上传失败，提示权限不足？
**A:** 
- 检查AccessKey是否有OSS权限
- 如果使用RAM用户，确保已授权 `AliyunOSSFullAccess` 权限
- 检查Bucket的读写权限设置

### Q4: 如何查看Bucket的Endpoint？
**A:**
- 在OSS控制台的Bucket列表中，点击Bucket名称
- 在 **"概览"** 页面可以看到 **"Endpoint"** 信息
- 格式：`https://bucket-name.region.aliyuncs.com`

### Q5: 区域代码填错了会怎样？
**A:** 
- 上传会失败，提示连接错误
- 请确保区域代码与Bucket创建时选择的地域一致

---

## 安全建议

1. **不要将 .env 文件提交到Git**
   - 已添加到 `.gitignore`
   - 如果误提交，立即删除并重新生成AccessKey

2. **使用RAM用户（推荐）**
   - 不要使用主账号的AccessKey
   - 创建RAM用户并授予最小权限

3. **定期轮换AccessKey**
   - 定期更换AccessKey提高安全性
   - 删除不再使用的AccessKey

4. **设置Bucket权限**
   - 生产环境建议使用 **"私有"** 权限
   - 通过签名URL访问图片

---

## 快速检查清单

- [ ] 已获取 AccessKey ID
- [ ] 已获取 AccessKey Secret（已保存）
- [ ] 已创建OSS Bucket
- [ ] 已记录Bucket名称
- [ ] 已确认区域代码
- [ ] 已填写 `.env` 文件
- [ ] 已测试上传功能

完成以上步骤后，您的OSS配置就完成了！🎉

