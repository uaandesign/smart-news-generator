# 🔐 Figma Token 权限配置指南

## ❌ 问题诊断结果

**发现的权限问题：**
- 当前 Token 包含了文件相关权限，但缺少基础的 `current_user:read` 权限
- 权限配置不完整，导致 API 调用失败（403 错误）

**当前 Token 包含的权限：**
- `file_comments:read` - 文件评论读取
- `file_dev_resources:read` - 开发资源读取
- `file_content:read` - 文件内容读取
- `file_metadata:read` - 文件元数据读取
- `library_assets:read` - 库资源读取
- `file_variables:read` - 文件变量读取

**缺少的关键权限：**
- `current_user:read` - 用户信息读取（基础权限）

## ✅ 解决方案

### 1. 重新生成 Figma Personal Access Token

1. **访问 Figma 开发者页面**
   ```
   https://www.figma.com/developers/api#access-tokens
   ```

2. **删除现有 Token**
   - 找到当前的 Token
   - 点击删除按钮

3. **生成新 Token**
   - 点击 "Generate new token"
   - 输入 Token 名称（如："DLP系统集成"）

### 2. 权限配置清单

**必须勾选的权限（按重要性排序）：**

#### 🔴 必需权限（缺一不可）
- ✅ **Current user** - 用户信息读取
- ✅ **File content** - 文件内容读取
- ✅ **File metadata** - 文件元数据读取

#### 🟡 推荐权限（功能完整性）
- ✅ **Library assets** - 库资源读取
- ✅ **Variables** - 变量读取
- ✅ **Library content** - 库内容读取

#### 🟢 可选权限（增强功能）
- ✅ **Dev resources** - 开发资源读取
- ✅ **Comments** - 评论读取

### 3. 配置步骤

1. **生成新 Token 时的权限选择界面**
   ```
   ☑️ Current user
   ☑️ File content
   ☑️ File metadata
   ☑️ Library assets
   ☑️ Variables
   ☑️ Library content
   ☑️ Dev resources
   ☑️ Comments
   ```

2. **复制新 Token**
   - 生成后立即复制 Token
   - Token 格式：`figd_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

3. **更新项目配置**
   ```bash
   npm run figma:setup
   ```
   - 输入新的 Token
   - 输入 Figma 文件链接

### 4. 验证配置

运行测试命令验证配置：
```bash
node test-figma-direct.js
```

**期望的成功输出：**
```
✅ 用户认证成功!
👤 用户: your-email@example.com
✅ 文件访问成功!
📄 文件名称: 飞连-SaaS---终端防泄漏-DLP-Part-2
```

## 🚨 常见问题

### Q: 为什么需要 "Current user" 权限？
A: 这是 Figma API 的基础权限，用于验证 Token 的有效性和用户身份。

### Q: 权限太多会有安全风险吗？
A: 这些都是只读权限，不会修改您的 Figma 文件，相对安全。

### Q: Token 多久会过期？
A: Figma Personal Access Token 通常不会自动过期，但建议定期更新。

## 📞 技术支持

如果按照以上步骤仍然无法解决问题，请检查：
1. 网络连接是否正常
2. 是否能正常访问 figma.com
3. 公司网络是否有防火墙限制

---

**下一步：** 请按照上述指南重新生成 Token，然后运行 `npm run figma:setup` 重新配置。