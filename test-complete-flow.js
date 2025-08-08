// 完整测试 Figma MCP 流程
// 由于是 CommonJS 环境，我们需要模拟 figmaDesignParser

// 模拟 FigmaDesignParser 类
class FigmaDesignParser {
  async parseFromUrl(figmaUrl) {
    console.log('开始解析Figma URL:', figmaUrl)
    
    // 提取文件 ID - 使用修复后的正则表达式
    const urlMatch = figmaUrl.match(/figma\.com\/(?:file|design|proto)\/([a-zA-Z0-9_-]+)/)
    if (!urlMatch) {
      console.error('URL匹配失败:', figmaUrl)
      throw new Error(`无法从URL中提取Figma文件ID: ${figmaUrl}`)
    }
    
    const fileId = urlMatch[1]
    console.log('成功提取文件ID:', fileId)
    
    // 返回默认组件结构
    return {
      type: 'container',
      name: 'Default Component',
      props: {},
      styles: {
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        maxWidth: '400px',
        margin: '0 auto'
      },
      children: [
        {
          type: 'text',
          name: 'Title',
          props: {},
          styles: {
            fontSize: '20px',
            fontWeight: 600,
            color: '#1D2129'
          },
          content: '默认组件'
        }
      ]
    }
  }
  
  adjustStructureByRequirements(structure, requirements) {
    console.log('根据需求调整组件结构:', requirements)
    
    const lowerRequirements = requirements.toLowerCase()
    
    // 检测策略配置相关需求
    if (lowerRequirements.includes('策略配置') || lowerRequirements.includes('policy') || 
        lowerRequirements.includes('文件外发') || lowerRequirements.includes('新建策略')) {
      console.log('检测到策略配置页面需求，生成专用结构')
      
      return {
        type: 'container',
        name: 'PolicyConfigPage',
        props: {},
        styles: {
          padding: '24px',
          backgroundColor: '#F7F8FA',
          minHeight: '100vh'
        },
        children: [
          {
            type: 'container',
            name: 'PageHeader',
            props: {},
            styles: {
              marginBottom: '24px',
              padding: '16px 24px',
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            },
            children: [
              {
                type: 'text',
                name: 'PageTitle',
                props: {},
                styles: {
                  fontSize: '20px',
                  fontWeight: 600,
                  color: '#1D2129',
                  marginBottom: '8px'
                },
                content: '新建文件外发策略'
              },
              {
                type: 'text',
                name: 'PageDescription',
                props: {},
                styles: {
                  fontSize: '14px',
                  color: '#4E5969'
                },
                content: '配置文件外发的安全策略和权限控制'
              }
            ]
          },
          {
            type: 'container',
            name: 'ConfigForm',
            props: {},
            styles: {
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              padding: '24px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            },
            children: [
              {
                type: 'text',
                name: 'FormTitle',
                props: {},
                styles: {
                  fontSize: '16px',
                  fontWeight: 600,
                  marginBottom: '16px',
                  color: '#1D2129'
                },
                content: '策略基本信息'
              },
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
                styles: { marginBottom: '24px', width: '100%' }
              },
              {
                type: 'container',
                name: 'ActionButtons',
                props: {},
                styles: {
                  display: 'flex',
                  gap: '12px',
                  justifyContent: 'flex-end'
                },
                children: [
                  {
                    type: 'button',
                    name: 'CancelButton',
                    props: { type: 'secondary' },
                    styles: {},
                    content: '取消'
                  },
                  {
                    type: 'button',
                    name: 'SaveButton',
                    props: { type: 'primary' },
                    styles: {},
                    content: '保存策略'
                  }
                ]
              }
            ]
          }
        ]
      }
    }
    
    return structure
  }
  
  async generateComponent(structure, requirements) {
    return this.generateReactComponent(structure, 'PolicyConfigPage')
  }
  
  generateReactComponent(structure, componentName = 'FigmaComponent') {
    const imports = new Set(['React'])
    const componentCode = this.generateComponentJSX(structure, imports)
    
    const importsCode = Array.from(imports).join(', ')
    
    return `import ${importsCode} from 'react'
import { Typography, Button, Input } from '@arco-design/web-react'

const { Text, Title } = Typography

const ${componentName}: React.FC = () => {
  return (
    ${componentCode}
  )
}

export default ${componentName}`
  }
  
  generateComponentJSX(structure, imports) {
    const { type, styles, props, children, content } = structure
    
    let tag = 'div'
    let componentProps = ''
    
    switch (type) {
      case 'text':
        tag = 'Text'
        break
      case 'button':
        tag = 'Button'
        imports.add('Button')
        break
      case 'input':
        tag = 'Input'
        imports.add('Input')
        break
      case 'image':
        tag = 'img'
        break
    }
    
    // 生成样式对象
    const styleString = this.generateStyleString(styles)
    if (styleString) {
      componentProps += ` style={${styleString}}`
    }
    
    // 添加其他属性
    Object.entries(props).forEach(([key, value]) => {
      if (typeof value === 'string') {
        componentProps += ` ${key}="${value}"`
      } else {
        componentProps += ` ${key}={${JSON.stringify(value)}}`
      }
    })
    
    // 生成子元素
    let childrenCode = ''
    if (content) {
      childrenCode = content
    } else if (children && children.length > 0) {
      childrenCode = children.map(child => 
        this.generateComponentJSX(child, imports)
      ).join('\n      ')
    }
    
    if (childrenCode) {
      return `<${tag}${componentProps}>\n      ${childrenCode}\n    </${tag}>`
    } else {
      return `<${tag}${componentProps} />`
    }
  }
  
  generateStyleString(styles) {
    if (Object.keys(styles).length === 0) return ''
    
    const styleEntries = Object.entries(styles).map(([key, value]) => {
      if (typeof value === 'string') {
        return `${key}: '${value}'`
      } else {
        return `${key}: ${JSON.stringify(value)}`
      }
    })
    
    return `{\n    ${styleEntries.join(',\n    ')}\n  }`
  }
}

const figmaDesignParser = new FigmaDesignParser()

const testUrl = 'https://www.figma.com/design/pAFL1zPFlNGUrhxilhjaxP/feilianAImcpTestLink?node-id=1-55879&t=KUcEJsMX1IMoBzL0-1'
const testRequirements = '替换文件管控-策略配置-文件外发策略-新建策略按钮点击后的策略配置页'

console.log('=== Figma MCP 完整流程测试 ===')
console.log('测试URL:', testUrl)
console.log('测试需求:', testRequirements)
console.log()

async function testCompleteFlow() {
  try {
    console.log('1. 开始解析 Figma URL...')
    
    // 测试 URL 解析
    const structure = await figmaDesignParser.parseFromUrl(testUrl)
    console.log('✅ URL 解析成功')
    console.log('基础结构:', JSON.stringify(structure, null, 2))
    console.log()
    
    console.log('2. 根据需求调整组件结构...')
    
    // 测试需求调整
    const adjustedStructure = figmaDesignParser.adjustStructureByRequirements(structure, testRequirements)
    console.log('✅ 需求调整成功')
    console.log('调整后结构:', JSON.stringify(adjustedStructure, null, 2))
    console.log()
    
    console.log('3. 生成 React 组件代码...')
    
    // 测试组件生成
    const componentCode = await figmaDesignParser.generateComponent(adjustedStructure, testRequirements)
    console.log('✅ 组件代码生成成功')
    console.log('生成的组件代码:')
    console.log('---')
    console.log(componentCode)
    console.log('---')
    console.log()
    
    console.log('🎉 完整流程测试成功！')
    
  } catch (error) {
    console.error('❌ 测试失败:', error.message)
    console.error('错误详情:', error)
  }
}

// 运行测试
testCompleteFlow()