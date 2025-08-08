# Figma MCP 配置指南

## 🚨 解决 "无法提取ID" 问题

如果您遇到 "还是无法提取id" 的问题，请按照以下步骤进行排查和解决：

### 1. 检查 Figma Access Token 配置

#### 步骤 1: 获取 Figma Personal Access Token

1. 访问 [Figma 开发者设置页面](https://www.figma.com/developers/api#access-tokens)
2. 登录您的 Figma 账户
3. 在 "Personal access tokens" 部分点击 "Create new token"
4. 输入 token 名称（例如："DLP Policy MCP"）
5. 点击 "Create token" 并复制生成的 token

#### 步骤 2: 配置环境变量

1. 在项目根目录找到 `.env` 文件
2. 将 `VITE_FIGMA_ACCESS_TOKEN=your_figma_access_token_here` 替换为：
   ```
   VITE_FIGMA_ACCESS_TOKEN=你的实际token
   ```
3. 保存文件并重启开发服务器

### 2. 验证 URL 格式

确保您的 Figma URL 格式正确：

✅ **支持的格式：**
- `https://www.figma.com/file/文件ID/文件名`
- `https://www.figma.com/design/文件ID/文件名`
- `https://www.figma.com/proto/文件ID/文件名`
- `https://figma.com/file/文件ID/文件名`

✅ **您的测试URL：**
```
https://www.figma.com/design/pAFL1zPFlNGUrhxilhjaxP/feilianAImcpTestLink?node-id=1-55879&t=KUcEJsMX1IMoBzL0-1
```

这个URL格式是正确的，文件ID是：`pAFL1zPFlNGUrhxilhjaxP`

### 3. 测试步骤

#### 方法 1: 使用专用测试页面

1. 启动开发服务器：`npm run dev`
2. 访问测试页面：http://localhost:5173/figma-url-test
3. 在测试页面中：
   - 输入您的 Figma URL
   - 点击 "测试URL解析" 验证解析功能
   - 点击 "测试Figma API" 验证API访问

#### 方法 2: 使用主要 MCP 页面

1. 访问：http://localhost:5173/figma-mcp
2. 在 "任务执行" 部分：
   - 输入 Figma URL：`https://www.figma.com/design/pAFL1zPFlNGUrhxilhjaxP/feilianAImcpTestLink?node-id=1-55879&t=KUcEJsMX1IMoBzL0-1`
   - 输入需求："替换文件管控-策略配置-文件外发策略-新建策略按钮点击后的策略配置页"
   - 点击 "启动任务"

### 4. 常见问题排查

#### 问题 1: "Figma Access Token未配置"
**解决方案：**
- 检查 `.env` 文件是否存在
- 确认 token 值不是 `your_figma_access_token_here`
- 重启开发服务器使环境变量生效

#### 问题 2: "Access Token无效或已过期"
**解决方案：**
- 重新生成新的 Personal Access Token
- 确认 token 复制完整，没有多余的空格
- 检查 Figma 账户是否有权限访问该文件

#### 问题 3: "没有访问此Figma文件的权限"
**解决方案：**
- 确认文件设置为公开访问，或
- 请文件所有者邀请您的 Figma 账户访问该文件
- 检查文件链接是否正确

#### 问题 4: "无法从URL中提取Figma文件ID"
**解决方案：**
- 确保使用完整的 Figma 分享链接
- 检查 URL 中是否包含 `figma.com/design/` 或 `figma.com/file/`
- 避免使用截断的或修改过的链接

### 5. 技术实现细节

我们的 URL 解析使用以下正则表达式：
```javascript
const urlMatch = figmaUrl.match(/figma\.com\/(?:file|design|proto)\/([a-zA-Z0-9_-]+)/)
```

这个模式支持：
- `file/` 路径（传统格式）
- `design/` 路径（新格式）
- `proto/` 路径（原型格式）
- 文件ID包含字母、数字、下划线和连字符

### 6. 验证成功标志

当配置正确时，您应该看到：

1. **URL解析测试页面：**
   - ✅ 解析成功
   - 文件ID: `pAFL1zPFlNGUrhxilhjaxP`

2. **API测试：**
   - ✅ 成功获取Figma文件: [文件名]

3. **MCP任务执行：**
   - ✅ 页面生成成功！
   - 生成的React组件代码

### 7. 联系支持

如果按照以上步骤仍然无法解决问题，请提供：
- 错误信息的完整截图
- 浏览器控制台的错误日志
- 您使用的 Figma URL
- 环境变量配置状态（不要包含实际的 token 值）

---

## 🎯 快速测试命令

```bash
# 1. 启动开发服务器
npm run dev

# 2. 在新终端窗口运行URL解析测试
node test-url-parsing.js

# 3. 访问测试页面
# http://localhost:5173/figma-url-test
```

## 📝 环境变量模板

```env
# .env 文件内容
VITE_FIGMA_ACCESS_TOKEN=figd_你的实际token值
VITE_API_BASE_URL=http://localhost:3000
```

**注意：** Figma Personal Access Token 通常以 `figd_` 开头。