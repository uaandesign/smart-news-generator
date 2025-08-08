import axios from 'axios'
import * as dotenv from 'dotenv'

// 加载环境变量
dotenv.config()

const FIGMA_ACCESS_TOKEN = process.env.FIGMA_ACCESS_TOKEN
const FIGMA_FILE_KEY = process.env.FIGMA_FILE_KEY

console.log('🔍 开始测试 Figma API 连接...')
console.log('Token:', FIGMA_ACCESS_TOKEN ? `${FIGMA_ACCESS_TOKEN.slice(0, 10)}...` : '未设置')
console.log('File Key:', FIGMA_FILE_KEY || '未设置')
console.log('')

if (!FIGMA_ACCESS_TOKEN) {
  console.error('❌ FIGMA_ACCESS_TOKEN 未设置')
  process.exit(1)
}

if (!FIGMA_FILE_KEY) {
  console.error('❌ FIGMA_FILE_KEY 未设置')
  process.exit(1)
}

async function testFigmaAPI() {
  try {
    console.log('📡 测试基本文件访问...')
    const fileResponse = await axios.get(
      `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}`,
      {
        headers: {
          'X-Figma-Token': FIGMA_ACCESS_TOKEN
        },
        timeout: 10000
      }
    )
    
    console.log('✅ 文件访问成功!')
    console.log('文件名称:', fileResponse.data.name)
    console.log('最后修改:', fileResponse.data.lastModified)
    console.log('')
    
    console.log('📡 测试组件访问...')
    const componentsResponse = await axios.get(
      `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/components`,
      {
        headers: {
          'X-Figma-Token': FIGMA_ACCESS_TOKEN
        },
        timeout: 10000
      }
    )
    
    console.log('✅ 组件访问成功!')
    console.log('组件数量:', Object.keys(componentsResponse.data.meta.components || {}).length)
    console.log('')
    
    console.log('📡 测试样式访问...')
    const stylesResponse = await axios.get(
      `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/styles`,
      {
        headers: {
          'X-Figma-Token': FIGMA_ACCESS_TOKEN
        },
        timeout: 10000
      }
    )
    
    console.log('✅ 样式访问成功!')
    console.log('样式数量:', Object.keys(stylesResponse.data.meta.styles || {}).length)
    console.log('')
    
    console.log('🎉 所有 API 测试通过!')
    
  } catch (error) {
    console.error('❌ API 测试失败:')
    
    if (error.response) {
      console.error('状态码:', error.response.status)
      console.error('错误信息:', error.response.data)
      
      switch (error.response.status) {
        case 401:
          console.error('\n🔑 认证失败 - 请检查:')
          console.error('1. FIGMA_ACCESS_TOKEN 是否正确')
          console.error('2. Token 是否已过期')
          console.error('3. Token 权限是否足够')
          break
        case 403:
          console.error('\n🚫 权限不足 - 请检查:')
          console.error('1. 是否有文件访问权限')
          console.error('2. Token 权限范围是否包含所需权限')
          break
        case 404:
          console.error('\n📁 文件未找到 - 请检查:')
          console.error('1. FIGMA_FILE_KEY 是否正确')
          console.error('2. 文件是否存在')
          console.error('3. 是否有文件访问权限')
          break
        default:
          console.error('\n❓ 未知错误')
      }
    } else if (error.request) {
      console.error('网络错误:', error.message)
      console.error('\n🌐 网络连接问题 - 请检查:')
      console.error('1. 网络连接是否正常')
      console.error('2. 防火墙设置')
      console.error('3. 代理设置')
    } else {
      console.error('请求配置错误:', error.message)
    }
    
    process.exit(1)
  }
}

testFigmaAPI()