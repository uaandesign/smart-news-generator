// 简单的配置服务器，用于处理.env文件的读写
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.text());

// .env文件路径
const envPath = path.join(__dirname, '.env');

// 读取.env文件
app.get('/api/config/env', (req, res) => {
  try {
    if (!fs.existsSync(envPath)) {
      // 如果.env文件不存在，创建默认内容
      const defaultEnv = `# Figma Access Token
# 请在 https://www.figma.com/developers/api#access-tokens 获取您的个人访问令牌
VITE_FIGMA_ACCESS_TOKEN=your_figma_access_token_here

# 其他环境变量
VITE_API_BASE_URL=http://localhost:3000
`;
      fs.writeFileSync(envPath, defaultEnv, 'utf8');
    }
    
    const content = fs.readFileSync(envPath, 'utf8');
    res.send(content);
  } catch (error) {
    console.error('读取.env文件失败:', error);
    res.status(500).json({ error: '读取配置文件失败' });
  }
});

// 更新.env文件
app.post('/api/config/env', (req, res) => {
  try {
    const content = req.body;
    fs.writeFileSync(envPath, content, 'utf8');
    console.log('✅ .env文件已更新');
    res.json({ success: true, message: '配置已保存' });
  } catch (error) {
    console.error('更新.env文件失败:', error);
    res.status(500).json({ error: '保存配置文件失败' });
  }
});

// 获取配置状态
app.get('/api/config/status', (req, res) => {
  try {
    if (!fs.existsSync(envPath)) {
      return res.json({ hasValidToken: false });
    }
    
    const content = fs.readFileSync(envPath, 'utf8');
    const tokenMatch = content.match(/VITE_FIGMA_ACCESS_TOKEN=(.+)/);
    
    if (!tokenMatch || tokenMatch[1] === 'your_figma_access_token_here') {
      return res.json({ hasValidToken: false });
    }
    
    const token = tokenMatch[1].trim();
    const tokenPreview = token.length > 10 ? 
      `${token.substring(0, 10)}...${token.substring(token.length - 4)}` : 
      token;
    
    res.json({ 
      hasValidToken: true, 
      tokenPreview 
    });
  } catch (error) {
    console.error('获取配置状态失败:', error);
    res.status(500).json({ error: '获取配置状态失败' });
  }
});

// 保存生成的组件文件
app.post('/api/files/save', (req, res) => {
  try {
    const { filePath, content } = req.body;
    const fullPath = path.join(__dirname, filePath);
    
    // 确保目录存在
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`✅ 文件已保存: ${filePath}`);
    res.json({ success: true, message: '文件已保存' });
  } catch (error) {
    console.error('保存文件失败:', error);
    res.status(500).json({ error: '保存文件失败' });
  }
});

// 验证Figma Token（代理请求以避免CORS问题）
app.post('/api/figma/validate', async (req, res) => {
  try {
    const { token } = req.body;
    
    const fetch = (await import('node-fetch')).default;
    const response = await fetch('https://api.figma.com/v1/me', {
      headers: {
        'X-Figma-Token': token
      }
    });
    
    if (response.ok) {
      const userData = await response.json();
      res.json({ 
        valid: true, 
        user: {
          name: userData.name,
          email: userData.email
        }
      });
    } else {
      res.json({ valid: false, error: 'Token无效' });
    }
  } catch (error) {
    console.error('验证Token失败:', error);
    res.status(500).json({ valid: false, error: '验证失败' });
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 配置服务器已启动: http://localhost:${PORT}`);
  console.log('📝 支持的API端点:');
  console.log('  - GET  /api/config/env     - 读取.env文件');
  console.log('  - POST /api/config/env     - 更新.env文件');
  console.log('  - GET  /api/config/status  - 获取配置状态');
  console.log('  - POST /api/files/save     - 保存生成的文件');
  console.log('  - POST /api/figma/validate - 验证Figma Token');
});

// 优雅关闭
process.on('SIGINT', () => {
  console.log('\n👋 配置服务器已关闭');
  process.exit(0);
});