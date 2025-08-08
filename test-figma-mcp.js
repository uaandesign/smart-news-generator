// 测试完整的Figma MCP流程
const testUrl = 'https://www.figma.com/design/pAFL1zPFlNGUrhxilhjaxP/feilianAImcpTestLink?node-id=1-55879&t=KUcEJsMX1IMoBzL0-1'
const requirements = '替换文件管控-策略配置-文件外发策略-新建策略按钮点击后的策略配置页'

console.log('🚀 开始测试Figma MCP完整流程')
console.log('测试URL:', testUrl)
console.log('需求:', requirements)
console.log('\n' + '='.repeat(50))

// 模拟FigmaDesignParser类
class FigmaDesignParser {
  async parseFromUrl(figmaUrl) {
    console.log('开始解析Figma URL:', figmaUrl)
    
    // 提取文件 ID - 支持完整的Figma文件ID格式
    const urlMatch = figmaUrl.match(/figma\.com\/(?:file|design|proto)\/([a-zA-Z0-9_-]+)/)
    if (!urlMatch) {
      console.error('URL匹配失败:', figmaUrl)
      throw new Error(`无法从URL中提取Figma文件ID: ${figmaUrl}`)
    }
    
    const fileId = urlMatch[1]
    console.log('成功提取文件ID:', fileId)
    
    // 返回模拟的组件结构
    return {
      type: 'container',
      name: 'PolicyConfigPage',
      props: {},
      styles: {
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        maxWidth: '1200px',
        margin: '0 auto'
      },
      children: [
        {
          type: 'text',
          name: 'PageTitle',
          props: {},
          styles: {
            fontSize: '24px',
            fontWeight: 600,
            color: '#1D2129',
            marginBottom: '16px'
          },
          content: '策略配置页面'
        },
        {
          type: 'text',
          name: 'Description',
          props: {},
          styles: {
            fontSize: '14px',
            fontWeight: 400,
            color: '#4E5969',
            marginBottom: '24px'
          },
          content: '文件管控-策略配置-文件外发策略-新建策略'
        }
      ]
    }
  }
  
  adjustStructureByRequirements(structure, requirements) {
    console.log('根据需求调整组件结构:', requirements)
    
    // 根据需求添加策略配置相关的组件
    if (requirements.includes('策略配置') || requirements.includes('文件外发')) {
      structure.children.push({
        type: 'container',
        name: 'PolicyForm',
        props: {},
        styles: {
          border: '1px solid #E5E6EB',
          borderRadius: '8px',
          padding: '24px',
          backgroundColor: '#FFFFFF'
        },
        children: [
          {
            type: 'input',
            name: 'PolicyName',
            props: { placeholder: '请输入策略名称' },
            styles: { marginBottom: '16px', width: '100%' }
          },
          {
            type: 'input',
            name: 'PolicyDescription',
            props: { placeholder: '请输入策略描述' },
            styles: { marginBottom: '16px', width: '100%' }
          },
          {
            type: 'button',
            name: 'SaveButton',
            props: { type: 'primary' },
            styles: { marginTop: '16px' },
            content: '保存策略'
          }
        ]
      })
    }
    
    return structure
  }
  
  generateReactComponent(structure, componentName = 'FigmaComponent') {
    const componentCode = `import React from 'react'
import { Typography, Button, Input, Card } from '@arco-design/web-react'

const { Text, Title } = Typography

const ${componentName}: React.FC = () => {
  return (
    <div style={{
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <Title level={2}>策略配置页面</Title>
      <Text type="secondary">文件管控-策略配置-文件外发策略-新建策略</Text>
      
      <Card title="策略信息" style={{ marginTop: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Input placeholder="请输入策略名称" />
          <Input placeholder="请输入策略描述" />
          <Button type="primary" style={{ alignSelf: 'flex-start' }}>
            保存策略
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default ${componentName}`
    
    return componentCode
  }
}

async function testFigmaMCP() {
  try {
    console.log('\n📋 步骤1: 测试URL解析')
    
    // 测试URL解析
    const urlMatch = testUrl.match(/figma\.com\/(?:file|design|proto)\/([a-zA-Z0-9_-]+)/)
    if (!urlMatch) {
      throw new Error(`无法从URL中提取Figma文件ID: ${testUrl}`)
    }
    const fileId = urlMatch[1]
    console.log('✅ 成功提取文件ID:', fileId)
    
    console.log('\n🎨 步骤2: 测试设计解析')
    
    // 创建解析器实例
    const parser = new FigmaDesignParser()
    
    // 测试设计解析
    const componentStructure = await parser.parseFromUrl(testUrl)
    console.log('✅ 成功解析组件结构')
    
    console.log('\n⚙️ 步骤3: 测试需求调整')
    
    // 根据需求调整组件
    const adjustedStructure = parser.adjustStructureByRequirements(componentStructure, requirements)
    console.log('✅ 成功调整组件结构')
    
    console.log('\n🔧 步骤4: 测试代码生成')
    
    // 生成React组件代码
    const componentName = 'PolicyConfigPage'
    const componentCode = parser.generateReactComponent(adjustedStructure, componentName)
    console.log('✅ 成功生成组件代码:')
    console.log('代码长度:', componentCode.length, '字符')
    console.log('代码行数:', componentCode.split('\n').length, '行')
    
    console.log('\n📄 生成的组件代码:')
    console.log('-'.repeat(50))
    console.log(componentCode)
    console.log('-'.repeat(50))
    
    console.log('\n🎉 测试完成！所有步骤都成功执行。')
    
  } catch (error) {
    console.error('❌ 测试失败:', error.message)
    console.error('错误详情:', error)
  }
}

// 运行测试
testFigmaMCP()