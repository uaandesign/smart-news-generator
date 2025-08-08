# Figma MCP 集成指南

## 🎯 概述

本项目集成了 Figma MCP (Model Context Protocol)，实现了从 Figma 设计稿到 React 代码的无缝转换。通过 MCP 协议，您可以直接读取 Figma 设计数据，提取设计令牌，并生成高保真度的 React 组件。

## 🚀 快速开始

### 1. 安装依赖

项目已自动安装所需依赖，包括：
- `@modelcontextprotocol/sdk` - MCP 核心 SDK
- `figma-api` - Figma API 客户端
- `axios` - HTTP 请求库
- `dotenv` - 环境变量管理
- `tsx` - TypeScript 执行器

### 2. 配置 Figma 访问权限

#### 方法一：使用配置向导（推荐）

```bash
npm run figma:setup
```

配置向导将引导您：
1. 获取 Figma Personal Access Token
2. 配置 Figma 文件 Key
3. 验证连接

#### 方法二：手动配置

1. **获取 Figma Personal Access Token**
   - 访问：https://www.figma.com/developers/api#access-tokens
   - 登录 Figma 账户
   - 点击 "Generate new token"
   - 复制生成的 token

2. **获取 Figma 文件 Key**
   - 打开您的 Figma 设计文件
   - 从 URL 中提取 File Key
   - URL 格式：`https://www.figma.com/file/{FILE_KEY}/...`

3. **配置环境变量**
   
   编辑 `.env` 文件：
   ```env
   FIGMA_ACCESS_TOKEN=your_figma_token_here
   FIGMA_FILE_KEY=your_file_key_here
   ```

### 3. 启动服务

```bash
# 启动开发服务器
npm run dev

# 访问 Figma 集成页面
# http://localhost:5173/figma-integration
```

## 📖 使用指南

### 在 React 组件中使用

#### 基础用法

```tsx
import { useFigma } from '../hooks/useFigma'

function MyComponent() {
  const figma = useFigma()
  
  const handleConnect = async () => {
    await figma.connect()
  }
  
  const handleLoadFile = async () => {
    await figma.loadFile('your-file-key')
  }
  
  return (
    <div>
      <button onClick={handleConnect}>
        {figma.isConnected ? '已连接' : '连接 Figma'}
      </button>
      <button onClick={handleLoadFile} disabled={!figma.isConnected}>
        加载文件
      </button>
    </div>
  )
}
```

#### 自动连接和加载

```tsx
import { useFigmaFile } from '../hooks/useFigma'

function AutoLoadComponent() {
  const { fileData, components, isLoading, error } = useFigmaFile('your-file-key')
  
  if (isLoading) return <div>加载中...</div>
  if (error) return <div>错误: {error}</div>
  
  return (
    <div>
      <h2>{fileData?.name}</h2>
      <p>组件数量: {Object.keys(components || {}).length}</p>
    </div>
  )
}
```

#### 提取设计令牌

```tsx
import { useFigmaDesignTokens } from '../hooks/useFigma'

function DesignTokens() {
  const { designTokens, isLoading } = useFigmaDesignTokens('your-file-key')
  
  if (isLoading) return <div>加载设计令牌...</div>
  
  return (
    <div>
      <h3>颜色令牌</h3>
      {Object.entries(designTokens?.colors || {}).map(([name, token]) => (
        <div key={name}>{name}: {JSON.stringify(token)}</div>
      ))}
    </div>
  )
}
```

### 直接使用 MCP 客户端

```tsx
import { figmaMCPClient } from '../services/figma-mcp'

async function generateComponent() {
  // 连接到 MCP 服务
  await figmaMCPClient.connect()
  
  // 获取文件数据
  const fileData = await figmaMCPClient.getFigmaFile('your-file-key')
  
  // 获取组件列表
  const components = await figmaMCPClient.getFigmaComponents('your-file-key')
  
  // 生成组件代码
  const code = await figmaMCPClient.generateComponentCode('your-file-key', 'component-key')
  
  // 导出图片
  const images = await figmaMCPClient.exportFigmaImages(
    'your-file-key',
    ['node-id-1', 'node-id-2'],
    'png',
    2
  )
  
  // 断开连接
  await figmaMCPClient.disconnect()
}
```

## 🛠️ 可用的 npm 脚本

```bash
# 配置 Figma 集成
npm run figma:setup

# 启动 Figma MCP 服务器
npm run figma:server

# 测试 Figma MCP 连接
npm run figma:test

# 启动开发服务器
npm run dev
```

## 🔧 API 参考

### useFigma Hook

```tsx
const figma = useFigma(options?)
```

**选项：**
- `fileKey?: string` - 自动加载的文件 Key
- `autoConnect?: boolean` - 是否自动连接

**返回值：**
- `isConnected: boolean` - 连接状态
- `isLoading: boolean` - 加载状态
- `error: string | null` - 错误信息
- `fileData: FigmaFileData | null` - 文件数据
- `components: Record<string, FigmaComponent> | null` - 组件列表
- `styles: Record<string, FigmaStyle> | null` - 样式列表
- `designTokens: any | null` - 设计令牌
- `connect(): Promise<void>` - 连接方法
- `disconnect(): Promise<void>` - 断开连接方法
- `loadFile(fileKey: string): Promise<void>` - 加载文件方法
- `loadComponents(fileKey: string): Promise<void>` - 加载组件方法
- `loadStyles(fileKey: string): Promise<void>` - 加载样式方法
- `extractTokens(fileKey: string): Promise<void>` - 提取令牌方法
- `generateComponent(fileKey: string, componentKey: string): Promise<string>` - 生成组件代码
- `exportImages(fileKey: string, nodeIds: string[], format?, scale?): Promise<Record<string, string>>` - 导出图片

### FigmaMCPClient 类

```tsx
const client = new FigmaMCPClient()
```

**方法：**
- `connect(): Promise<void>` - 连接到 MCP 服务
- `disconnect(): Promise<void>` - 断开连接
- `getFigmaFile(fileKey: string): Promise<FigmaFileData>` - 获取文件数据
- `getFigmaComponents(fileKey: string): Promise<{components: Record<string, FigmaComponent>}>` - 获取组件
- `getFigmaStyles(fileKey: string): Promise<{styles: Record<string, FigmaStyle>}>` - 获取样式
- `exportFigmaImages(fileKey: string, nodeIds: string[], format?, scale?): Promise<{images: Record<string, string>}>` - 导出图片
- `extractDesignTokens(fileKey: string): Promise<any>` - 提取设计令牌
- `generateComponentCode(fileKey: string, componentKey: string): Promise<string>` - 生成组件代码

## 🎨 设计令牌提取

系统会自动从 Figma 文件中提取以下设计令牌：

- **颜色令牌** - 填充样式
- **字体令牌** - 文本样式
- **阴影令牌** - 效果样式
- **间距令牌** - 布局信息
- **圆角令牌** - 边框样式

## 🔄 代码生成

系统可以根据 Figma 组件自动生成：

- React 组件代码
- TypeScript 类型定义
- CSS 样式
- Tailwind CSS 类名

## 🚨 故障排除

### 常见问题

1. **连接失败**
   - 检查 Figma Token 是否正确
   - 确认 Token 权限是否足够
   - 验证网络连接

2. **文件加载失败**
   - 检查文件 Key 是否正确
   - 确认对文件有访问权限
   - 验证文件是否存在

3. **MCP 服务启动失败**
   - 检查依赖是否正确安装
   - 确认环境变量配置
   - 查看控制台错误信息

### 调试模式

启用调试日志：

```bash
DEBUG=figma-mcp npm run figma:server
```

## 📝 最佳实践

1. **安全性**
   - 不要在代码中硬编码 Token
   - 使用环境变量管理敏感信息
   - 定期更新 Access Token

2. **性能优化**
   - 缓存文件数据避免重复请求
   - 按需加载组件和样式
   - 使用图片压缩和优化

3. **代码质量**
   - 使用 TypeScript 确保类型安全
   - 遵循组件命名规范
   - 保持代码结构清晰

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进 Figma MCP 集成功能！

## 📄 许可证

MIT License