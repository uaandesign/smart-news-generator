// Figma MCP Client for browser environment
// Note: This is a mock implementation for browser compatibility
// In production, you would use a WebSocket or HTTP transport

export interface FigmaFileData {
  document: any
  components: any
  styles: any
  name: string
  lastModified: string
  thumbnailUrl: string
  version: string
}

export interface FigmaComponent {
  key: string
  name: string
  description: string
  componentSetId?: string
  documentationLinks: any[]
}

export interface FigmaStyle {
  key: string
  name: string
  description: string
  styleType: 'FILL' | 'TEXT' | 'EFFECT' | 'GRID'
}

export class FigmaMCPClient {
  private wsConnection: WebSocket | null = null
  private requestId = 0
  private pendingRequests = new Map<number, { resolve: Function; reject: Function }>()

  async connect(wsUrl: string = 'ws://localhost:8080/mcp'): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        // 连接到 WebSocket MCP 服务器
        this.wsConnection = new WebSocket(wsUrl)

        // 监听消息
        this.wsConnection.onmessage = (event) => {
          try {
            const response = JSON.parse(event.data)
            if (response.id && this.pendingRequests.has(response.id)) {
              const { resolve, reject } = this.pendingRequests.get(response.id)!
              this.pendingRequests.delete(response.id)
              
              if (response.error) {
                reject(new Error(response.error.message || 'MCP request failed'))
              } else {
                resolve(response.result)
              }
            }
          } catch (error) {
            console.log('MCP Server message:', event.data)
          }
        }

        // 监听错误
        this.wsConnection.onerror = (error) => {
          console.error('MCP WebSocket error:', error)
          reject(error)
        }

        // 监听连接关闭
        this.wsConnection.onclose = () => {
          console.log('MCP WebSocket connection closed')
          this.wsConnection = null
        }

        // 监听连接打开
        this.wsConnection.onopen = () => {
          resolve()
        }

      } catch (error) {
        reject(error)
      }
    })
  }

  private async sendRequest(method: string, params: any): Promise<any> {
    if (!this.wsConnection || this.wsConnection.readyState !== WebSocket.OPEN) {
      throw new Error('MCP client not connected')
    }

    const id = ++this.requestId
    const request = {
      jsonrpc: '2.0',
      id,
      method,
      params
    }

    return new Promise((resolve, reject) => {
      this.pendingRequests.set(id, { resolve, reject })
      
      this.wsConnection!.send(JSON.stringify(request))
      
      // 设置超时
      setTimeout(() => {
        if (this.pendingRequests.has(id)) {
          this.pendingRequests.delete(id)
          reject(new Error('Request timeout'))
        }
      }, 30000)
    })
  }

  async getFigmaFile(fileKey: string): Promise<FigmaFileData> {
    const result = await this.sendRequest('tools/call', {
      name: 'get_figma_file',
      arguments: { fileKey }
    })
    
    if (result.content && result.content[0]) {
      return JSON.parse(result.content[0].text)
    }
    throw new Error('Invalid response format')
  }

  async getFigmaComponents(fileKey: string): Promise<{ meta: any; components: Record<string, FigmaComponent> }> {
    const result = await this.sendRequest('tools/call', {
      name: 'get_figma_components',
      arguments: { fileKey }
    })
    
    if (result.content && result.content[0]) {
      return JSON.parse(result.content[0].text)
    }
    throw new Error('Invalid response format')
  }

  async getFigmaStyles(fileKey: string): Promise<{ meta: any; styles: Record<string, FigmaStyle> }> {
    const result = await this.sendRequest('tools/call', {
      name: 'get_figma_styles',
      arguments: { fileKey }
    })
    
    if (result.content && result.content[0]) {
      return JSON.parse(result.content[0].text)
    }
    throw new Error('Invalid response format')
  }

  async exportFigmaImages(
    fileKey: string, 
    nodeIds: string[], 
    format: 'jpg' | 'png' | 'svg' | 'pdf' = 'png',
    scale: number = 1
  ): Promise<{ images: Record<string, string> }> {
    const result = await this.sendRequest('tools/call', {
      name: 'export_figma_images',
      arguments: { fileKey, nodeIds, format, scale }
    })
    
    if (result.content && result.content[0]) {
      return JSON.parse(result.content[0].text)
    }
    throw new Error('Invalid response format')
  }

  async disconnect(): Promise<void> {
    if (this.wsConnection) {
      this.wsConnection.close()
      this.wsConnection = null
    }
    this.pendingRequests.clear()
  }

  // 辅助方法：从 Figma 文件中提取设计令牌
  async extractDesignTokens(fileKey: string) {
    try {
      const [fileData, stylesData] = await Promise.all([
        this.getFigmaFile(fileKey),
        this.getFigmaStyles(fileKey)
      ])

      const tokens = {
        colors: {},
        typography: {},
        spacing: {},
        borderRadius: {},
        shadows: {}
      }

      // 提取颜色令牌
      Object.values(stylesData.styles).forEach((style: any) => {
        if (style.styleType === 'FILL') {
          tokens.colors[style.name] = style
        } else if (style.styleType === 'TEXT') {
          tokens.typography[style.name] = style
        } else if (style.styleType === 'EFFECT') {
          tokens.shadows[style.name] = style
        }
      })

      return tokens
    } catch (error) {
      console.error('Failed to extract design tokens:', error)
      throw error
    }
  }

  // 辅助方法：生成组件代码
  async generateComponentCode(fileKey: string, componentKey: string): Promise<string> {
    try {
      const componentsData = await this.getFigmaComponents(fileKey)
      const component = componentsData.components[componentKey]
      
      if (!component) {
        throw new Error(`Component ${componentKey} not found`)
      }

      // 这里可以根据组件信息生成 React 代码
      // 实际实现需要根据具体的设计结构来解析
      const componentCode = `
import React from 'react'
import { ${this.toPascalCase(component.name)}Props } from './types'

export const ${this.toPascalCase(component.name)}: React.FC<${this.toPascalCase(component.name)}Props> = (props) => {
  return (
    <div className="${this.toKebabCase(component.name)}">
      {/* Component implementation based on Figma design */}
      {/* ${component.description} */}
    </div>
  )
}
`
      return componentCode
    } catch (error) {
      console.error('Failed to generate component code:', error)
      throw error
    }
  }

  private toPascalCase(str: string): string {
    return str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return word.toUpperCase()
    }).replace(/\s+/g, '')
  }

  private toKebabCase(str: string): string {
    return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase()
  }
}

// 单例实例
export const figmaMCPClient = new FigmaMCPClient()