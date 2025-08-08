import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { CallToolRequestSchema, ListToolsRequestSchema, CallToolRequest, ListToolsRequest } from '@modelcontextprotocol/sdk/types.js'
import axios from 'axios'
import * as dotenv from 'dotenv'

// 加载环境变量
dotenv.config()

class FigmaServer {
  private server: Server
  private figmaToken: string

  constructor() {
    this.figmaToken = process.env.FIGMA_ACCESS_TOKEN || ''
    this.server = new Server(
      {
        name: 'figma-mcp-server',
        version: '1.0.0'
      },
      {
        capabilities: {
          tools: {}
        }
      }
    )
    
    this.setupToolHandlers()
  }

  private setupToolHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: 'get_figma_file',
          description: '获取 Figma 文件数据',
          inputSchema: {
            type: 'object',
            properties: {
              fileKey: { type: 'string', description: 'Figma 文件 Key' }
            },
            required: ['fileKey']
          }
        },
        {
          name: 'get_figma_components',
          description: '获取 Figma 组件信息',
          inputSchema: {
            type: 'object',
            properties: {
              fileKey: { type: 'string', description: 'Figma 文件 Key' }
            },
            required: ['fileKey']
          }
        },
        {
          name: 'get_figma_styles',
          description: '获取 Figma 样式信息（颜色、字体等）',
          inputSchema: {
            type: 'object',
            properties: {
              fileKey: { type: 'string', description: 'Figma 文件 Key' }
            },
            required: ['fileKey']
          }
        },
        {
          name: 'export_figma_images',
          description: '导出 Figma 图片资源',
          inputSchema: {
            type: 'object',
            properties: {
              fileKey: { type: 'string', description: 'Figma 文件 Key' },
              nodeIds: { type: 'array', items: { type: 'string' }, description: '节点 ID 列表' },
              format: { type: 'string', enum: ['jpg', 'png', 'svg', 'pdf'], description: '导出格式' },
              scale: { type: 'number', description: '缩放比例' }
            },
            required: ['fileKey', 'nodeIds']
          }
        }
      ]
    }))

    this.server.setRequestHandler(CallToolRequestSchema, async (request: CallToolRequest) => {
      const { name, arguments: args } = request.params
      
      switch (name) {
        case 'get_figma_file':
          return await this.getFigmaFile(args.fileKey as string)
        case 'get_figma_components':
          return await this.getFigmaComponents(args.fileKey as string)
        case 'get_figma_styles':
          return await this.getFigmaStyles(args.fileKey as string)
        case 'export_figma_images':
          return await this.exportFigmaImages(
            args.fileKey as string,
            args.nodeIds as string[],
            args.format as string,
            args.scale as number
          )
        default:
          throw new Error(`Unknown tool: ${name}`)
      }
    })
  }

  private async getFigmaFile(fileKey: string) {
    try {
      const response = await axios.get(
        `https://api.figma.com/v1/files/${fileKey}`,
        {
          headers: {
            'X-Figma-Token': this.figmaToken
          }
        }
      )
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(response.data, null, 2)
        }]
      }
    } catch (error: any) {
      throw new Error(`Failed to fetch Figma file: ${error.message}`)
    }
  }

  private async getFigmaComponents(fileKey: string) {
    try {
      const response = await axios.get(
        `https://api.figma.com/v1/files/${fileKey}/components`,
        {
          headers: {
            'X-Figma-Token': this.figmaToken
          }
        }
      )
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(response.data, null, 2)
        }]
      }
    } catch (error: any) {
      throw new Error(`Failed to fetch Figma components: ${error.message}`)
    }
  }

  private async getFigmaStyles(fileKey: string) {
    try {
      const response = await axios.get(
        `https://api.figma.com/v1/files/${fileKey}/styles`,
        {
          headers: {
            'X-Figma-Token': this.figmaToken
          }
        }
      )
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(response.data, null, 2)
        }]
      }
    } catch (error: any) {
      throw new Error(`Failed to fetch Figma styles: ${error.message}`)
    }
  }

  private async exportFigmaImages(fileKey: string, nodeIds: string[], format: string = 'png', scale: number = 1) {
    try {
      const response = await axios.get(
        `https://api.figma.com/v1/images/${fileKey}`,
        {
          headers: {
            'X-Figma-Token': this.figmaToken
          },
          params: {
            ids: nodeIds.join(','),
            format,
            scale
          }
        }
      )
      return {
        content: [{
          type: 'text',
          text: JSON.stringify(response.data, null, 2)
        }]
      }
    } catch (error: any) {
      throw new Error(`Failed to export Figma images: ${error.message}`)
    }
  }

  async run() {
    const transport = new StdioServerTransport()
    await this.server.connect(transport)
    console.log('Figma MCP Server started')
  }
}

const server = new FigmaServer()
server.run().catch(console.error)