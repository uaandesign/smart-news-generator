# Figma 连接问题解决方案

## 🚨 常见错误及解决方案

### 1. "Figma API 连接失败" 错误

**症状：** 页面显示 "Figma API 连接失败，请检查 Token 是否正确"

**可能原因：**
- 网络连接问题
- Figma Token 无效或过期
- Token 权限不足
- 文件访问权限问题

**解决步骤：**

#### 步骤 1: 检查网络连接
```bash
# 测试网络连接
curl -I https://api.figma.com
```

#### 步骤 2: 验证 Token 配置
```bash
# 检查环境变量
cat .env | grep FIGMA
```

#### 步骤 3: 重新配置 Token
```bash
# 运行配置向导
npm run figma:setup
```

#### 步骤 4: 验证 Token 权限
确保您的 Figma Personal Access Token 包含以下权限：
- ✅ File content
- ✅ File metadata  
- ✅ Library assets
- ✅ Variables
- ✅ Library content (推荐)
- ✅ Dev resources (推荐)

### 2. "Token 无效或已过期" 错误

**解决方案：**
1. 访问 [Figma Developer Settings](https://www.figma.com/developers/api#access-tokens)
2. 删除旧的 Token
3. 生成新的 Personal Access Token
4. 确保选择正确的权限范围
5. 运行 `npm run figma:setup` 重新配置

### 3. "文件未找到" 错误

**解决方案：**
1. 检查 Figma 文件 URL 格式：
   ```
   https://www.figma.com/file/{FILE_KEY}/...
   ```
2. 确保您有文件访问权限
3. 验证文件是否为公开或已共享给您
4. 重新复制文件 URL 并提取正确的 File Key

### 4. "权限不足" 错误

**解决方案：**
1. 检查 Token 权限设置
2. 确保您是文件的所有者或有编辑权限
3. 如果是团队文件，确保 Token 有团队访问权限
4. 重新生成 Token 并选择更广泛的权限

### 5. 网络超时问题

**症状：** API 请求超时

**解决方案：**
1. 检查网络连接稳定性
2. 检查防火墙设置
3. 如果使用代理，确保代理配置正确
4. 尝试使用不同的网络环境

## 🔧 诊断工具

### 自动诊断
访问诊断页面进行自动检测：
```
http://localhost:5173/figma-diagnostic
```

### 手动测试
```bash
# 测试 API 连接
node test-figma-api.js

# 测试 MCP 服务
npm run figma:test
```

## 📋 配置检查清单

- [ ] Figma Personal Access Token 已生成
- [ ] Token 权限包含必要的范围
- [ ] `.env` 文件配置正确
- [ ] 文件 Key 格式正确
- [ ] 有文件访问权限
- [ ] 网络连接正常
- [ ] MCP 服务运行正常

## 🆘 获取帮助

如果以上解决方案都无法解决问题：

1. **运行完整诊断：**
   ```bash
   npm run figma:test
   ```

2. **查看详细日志：**
   ```bash
   DEBUG=figma-mcp npm run figma:server
   ```

3. **检查系统要求：**
   - Node.js 版本 >= 18
   - 网络连接稳定
   - Figma 账户有效

4. **联系支持：**
   - 提供错误日志
   - 描述具体的错误症状
   - 说明已尝试的解决步骤

## 🔄 重置配置

如果需要完全重置 Figma 配置：

```bash
# 清除环境变量
echo "# Figma MCP 配置" > .env
echo "FIGMA_ACCESS_TOKEN=" >> .env
echo "FIGMA_FILE_KEY=" >> .env
echo "VITE_FIGMA_ACCESS_TOKEN=" >> .env
echo "VITE_FIGMA_FILE_KEY=" >> .env

# 重新配置
npm run figma:setup
```

---

**注意：** 请确保不要在公共代码库中提交包含真实 Token 的 `.env` 文件。