import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

async function testFigmaAPI() {
  console.log('🔍 开始测试 Figma API 连接...');
  
  const token = process.env.FIGMA_ACCESS_TOKEN || process.env.VITE_FIGMA_ACCESS_TOKEN;
  const fileKey = process.env.FIGMA_FILE_KEY || process.env.VITE_FIGMA_FILE_KEY;
  
  console.log('📋 配置信息:');
  console.log('Token:', token ? `${token.substring(0, 10)}...` : '❌ 未找到');
  console.log('File Key:', fileKey || '❌ 未找到');
  
  if (!token) {
    console.error('❌ 错误: 未找到 Figma Access Token');
    return;
  }
  
  if (!fileKey) {
    console.error('❌ 错误: 未找到 Figma File Key');
    return;
  }
  
  try {
    console.log('\n🌐 测试网络连接到 Figma API...');
    
    // 首先测试用户信息API（最轻量的请求）
    console.log('1️⃣ 测试用户认证...');
    const userResponse = await axios.get('https://api.figma.com/v1/me', {
      headers: {
        'X-Figma-Token': token
      },
      timeout: 15000
    });
    
    console.log('✅ 用户认证成功!');
    console.log('👤 用户:', userResponse.data.email);
    
    // 然后测试文件基本信息
    console.log('\n2️⃣ 测试文件访问...');
    const response = await axios.get(`https://api.figma.com/v1/files/${fileKey}?depth=1&geometry=paths`, {
      headers: {
        'X-Figma-Token': token
      },
      timeout: 20000
    });
    
    console.log('✅ API 连接成功!');
    console.log('📄 文件名称:', response.data.name);
    console.log('📅 最后修改:', response.data.lastModified);
    console.log('🎨 页面数量:', response.data.document.children.length);
    
    // 测试特定节点访问
    const nodeId = '5170-1104904';
    console.log(`\n🎯 测试节点访问 (${nodeId})...`);
    
    const nodeResponse = await axios.get(`https://api.figma.com/v1/files/${fileKey}/nodes?ids=${nodeId}`, {
      headers: {
        'X-Figma-Token': token
      },
      timeout: 10000
    });
    
    if (nodeResponse.data.nodes[nodeId]) {
      console.log('✅ 节点访问成功!');
      console.log('📦 节点类型:', nodeResponse.data.nodes[nodeId].document.type);
    } else {
      console.log('⚠️  节点未找到，但API连接正常');
    }
    
  } catch (error) {
    console.error('❌ API 连接失败:');
    
    if (error.response) {
      console.error('状态码:', error.response.status);
      console.error('错误信息:', error.response.data);
      
      if (error.response.status === 403) {
        console.error('\n🔐 权限问题分析:');
        console.error('- Token 可能已过期');
        console.error('- Token 权限不足');
        console.error('- 文件访问权限不够');
        console.error('\n💡 建议:');
        console.error('1. 重新生成 Figma Personal Access Token');
        console.error('2. 确保勾选所有必要权限');
        console.error('3. 确认对该文件有访问权限');
      } else if (error.response.status === 404) {
        console.error('\n📁 文件未找到:');
        console.error('- 检查 File Key 是否正确');
        console.error('- 确认文件是否存在');
        console.error('- 确认文件是否为公开或有访问权限');
      }
    } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      console.error('\n🌐 网络连接问题:');
      console.error('- 检查网络连接');
      console.error('- 检查防火墙设置');
      console.error('- 尝试使用VPN');
    } else {
      console.error('详细错误:', error.message);
    }
  }
}

testFigmaAPI().catch(console.error);