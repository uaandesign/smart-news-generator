#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import readline from 'readline'

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve)
  })
}

async function setupFigma() {
  console.log('🎨 Figma MCP 集成配置向导')
  console.log('================================\n')
  
  console.log('📋 配置步骤：')
  console.log('1. 获取 Figma Personal Access Token')
  console.log('2. 获取 Figma 文件 Key')
  console.log('3. 配置环境变量\n')
  
  // 获取 Figma Token
  console.log('🔑 步骤 1: 获取 Figma Personal Access Token')
  console.log('请访问: https://www.figma.com/developers/api#access-tokens')
  console.log('1. 登录您的 Figma 账户')
  console.log('2. 点击 "Generate new token"')
  console.log('3. 复制生成的 token\n')
  
  const figmaToken = await question('请输入您的 Figma Personal Access Token: ')
  
  if (!figmaToken || !figmaToken.startsWith('figd_')) {
    console.log('❌ 无效的 Figma Token，Token 应该以 "figd_" 开头')
    process.exit(1)
  }
  
  // 获取文件 Key
  console.log('\n📁 步骤 2: 获取 Figma 文件 Key')
  console.log('从 Figma 文件 URL 中提取 File Key')
  console.log('URL 格式: https://www.figma.com/file/{FILE_KEY}/...')
  console.log('例如: https://www.figma.com/file/abc123def456/My-Design')
  console.log('File Key 就是: abc123def456\n')
  
  const figmaFileKey = await question('请输入您的 Figma 文件 Key (可选，稍后也可以在界面中输入): ')
  
  // 更新 .env 文件
  console.log('\n⚙️  步骤 3: 配置环境变量')
  
  const envPath = path.join(process.cwd(), '.env')
  let envContent = ''
  
  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf8')
  }
  
  // 更新或添加 Figma 配置
  const lines = envContent.split('\n')
  let tokenUpdated = false
  let fileKeyUpdated = false
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('FIGMA_ACCESS_TOKEN=')) {
      lines[i] = `FIGMA_ACCESS_TOKEN=${figmaToken}`
      tokenUpdated = true
    } else if (lines[i].startsWith('FIGMA_FILE_KEY=') && figmaFileKey) {
      lines[i] = `FIGMA_FILE_KEY=${figmaFileKey}`
      fileKeyUpdated = true
    }
  }
  
  if (!tokenUpdated) {
    lines.push(`FIGMA_ACCESS_TOKEN=${figmaToken}`)
  }
  
  if (!fileKeyUpdated && figmaFileKey) {
    lines.push(`FIGMA_FILE_KEY=${figmaFileKey}`)
  }
  
  // 写入 .env 文件
  fs.writeFileSync(envPath, lines.join('\n'))
  
  console.log('✅ 环境变量配置完成！')
  console.log(`📝 配置已保存到: ${envPath}`)
  
  // 验证配置
  console.log('\n🔍 验证配置...')
  
  try {
    const { default: axios } = await import('axios')
    const response = await axios.get('https://api.figma.com/v1/me', {
      headers: {
        'X-Figma-Token': figmaToken
      }
    })
    
    console.log('✅ Figma API 连接成功！')
    console.log(`👤 用户: ${response.data.handle}`)
    console.log(`📧 邮箱: ${response.data.email}`)
    
    if (figmaFileKey) {
      try {
        const fileResponse = await axios.get(`https://api.figma.com/v1/files/${figmaFileKey}`, {
          headers: {
            'X-Figma-Token': figmaToken
          }
        })
        console.log(`✅ 文件访问成功: ${fileResponse.data.name}`)
      } catch (error) {
        console.log('⚠️  文件访问失败，请检查文件 Key 和权限')
      }
    }
    
  } catch (error) {
    console.log('❌ Figma API 连接失败，请检查 Token 是否正确')
    console.log('错误信息:', error.response?.data?.message || error.message)
  }
  
  console.log('\n🚀 配置完成！')
  console.log('现在您可以：')
  console.log('1. 启动开发服务器: npm run dev')
  console.log('2. 访问 Figma 集成页面: http://localhost:5173/figma-integration')
  console.log('3. 开始使用 Figma MCP 功能')
  
  rl.close()
}

setupFigma().catch(console.error)