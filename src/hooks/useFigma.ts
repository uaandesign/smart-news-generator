import { useState, useEffect, useCallback } from 'react'
import { figmaMCPClient, FigmaFileData, FigmaComponent, FigmaStyle } from '../services/figma-mcp'
import { figmaDesignParser, FigmaNode, ComponentStructure } from '../utils/figma-design-parser'

export interface UseFigmaOptions {
  fileKey?: string
  autoConnect?: boolean
}

export interface UseFigmaReturn {
  isConnected: boolean
  isLoading: boolean
  error: string | null
  fileData: FigmaFileData | null
  components: Record<string, FigmaComponent> | null
  styles: Record<string, FigmaStyle> | null
  designTokens: any | null
  connect: () => Promise<void>
  disconnect: () => Promise<void>
  loadFile: (fileKey: string) => Promise<void>
  loadComponents: (fileKey: string) => Promise<void>
  loadStyles: (fileKey: string) => Promise<void>
  extractTokens: (fileKey: string) => Promise<void>
  generateComponent: (fileKey: string, componentKey: string) => Promise<string>
  exportImages: (fileKey: string, nodeIds: string[], format?: 'jpg' | 'png' | 'svg' | 'pdf', scale?: number) => Promise<Record<string, string>>
  parseDesignFromUrl: (figmaUrl: string, requirements?: string) => Promise<string>
}

export const useFigma = (options: UseFigmaOptions = {}): UseFigmaReturn => {
  const { fileKey, autoConnect = false } = options
  
  const [isConnected, setIsConnected] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fileData, setFileData] = useState<FigmaFileData | null>(null)
  const [components, setComponents] = useState<Record<string, FigmaComponent> | null>(null)
  const [styles, setStyles] = useState<Record<string, FigmaStyle> | null>(null)
  const [designTokens, setDesignTokens] = useState<any | null>(null)

  const connect = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      // 检查环境变量配置
      const token = import.meta.env.VITE_FIGMA_ACCESS_TOKEN || process.env.FIGMA_ACCESS_TOKEN
      
      if (!token) {
        // 如果没有配置Token，使用增强的模拟模式
        console.warn('Figma Token 未配置，使用增强模拟模式')
        setError('Figma Token 未配置，当前使用增强模拟模式。要获得最佳设计还原效果，请配置真实的 Figma Token。')
        setIsConnected(true)
        return
      }
      
      // 尝试连接到 Figma API
      try {
        // 使用一个简单的测试请求来验证连接
        const testResponse = await fetch('https://api.figma.com/v1/me', {
          method: 'GET',
          headers: {
            'X-Figma-Token': token
          },
          signal: AbortSignal.timeout(10000)
        })
        
        if (!testResponse.ok) {
          if (testResponse.status === 401) {
            throw new Error('Figma Token 无效或已过期')
          } else if (testResponse.status === 403) {
            throw new Error('Figma Token 权限不足')
          } else {
            throw new Error(`Figma API 错误: ${testResponse.status}`)
          }
        }
        
        setIsConnected(true)
        setError(null)
      } catch (fetchError: any) {
        if (fetchError.name === 'TimeoutError') {
          throw new Error('Figma API 连接超时，请检查网络连接')
        } else if (fetchError.name === 'TypeError') {
          // 网络错误，使用增强模拟模式
          console.warn('网络连接失败，使用增强模拟模式')
          setError('网络连接失败，当前使用增强模拟模式。设计还原可能不够精确。')
          setIsConnected(true)
          return
        } else {
          throw fetchError
        }
      }
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Figma 连接失败'
      setError(errorMessage)
      // 即使连接失败，也允许使用模拟模式
      setIsConnected(true)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const disconnect = useCallback(async () => {
    try {
      await figmaMCPClient.disconnect()
      setIsConnected(false)
      setFileData(null)
      setComponents(null)
      setStyles(null)
      setDesignTokens(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to disconnect from Figma MCP')
    }
  }, [])

  const loadFile = useCallback(async (targetFileKey: string) => {
    if (!isConnected) {
      setError('Not connected to Figma MCP')
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      
      const token = import.meta.env.VITE_FIGMA_ACCESS_TOKEN
      if (!token) {
        throw new Error('Figma Token 未配置')
      }
      
      // 实际调用 Figma API
      const response = await fetch(`https://api.figma.com/v1/files/${targetFileKey}?depth=1`, {
        headers: {
          'X-Figma-Token': token
        },
        signal: AbortSignal.timeout(10000)
      })
      
      if (!response.ok) {
        throw new Error(`Figma API 错误: ${response.status}`)
      }
      
      const data = await response.json()
      const fileData = {
        name: data.name || '未知文件',
        lastModified: data.lastModified || new Date().toISOString(),
        version: data.version || '1.0.0',
        thumbnailUrl: data.thumbnailUrl || 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=figma%20design%20file%20preview&image_size=square',
        pages: data.document?.children?.map((page: any) => ({
          id: page.id,
          name: page.name,
          type: page.type
        })) || [],
        document: data.document || null,
        components: data.components || {},
        styles: data.styles || {}
      }
      setFileData(fileData)
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载 Figma 文件失败')
      // 回退到模拟数据
      const mockData = {
        name: `设计文件 ${targetFileKey.slice(0, 8)}`,
        lastModified: new Date().toISOString(),
        version: '1.0.0',
        thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20ui%20design%20mockup&image_size=square',
        pages: [],
        document: null,
        components: {},
        styles: {}
      }
      setFileData(mockData)
    } finally {
      setIsLoading(false)
    }
  }, [isConnected])

  const loadComponents = useCallback(async (targetFileKey: string) => {
    if (!isConnected) {
      setError('Not connected to Figma MCP')
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      await new Promise(resolve => setTimeout(resolve, 1000))
      // 模拟组件数据
      const mockComponents = {
        'btn-primary': {
          name: 'Primary Button',
          description: '主要按钮组件',
          type: 'COMPONENT',
          id: 'btn-primary',
          key: 'btn-primary',
          documentationLinks: []
        },
        'card-basic': {
          name: 'Basic Card',
          description: '基础卡片组件',
          type: 'COMPONENT',
          id: 'card-basic',
          key: 'card-basic',
          documentationLinks: []
        },
        'input-field': {
          name: 'Input Field',
          description: '输入框组件',
          type: 'COMPONENT',
          id: 'input-field',
          key: 'input-field',
          documentationLinks: []
        }
      }
      setComponents(mockComponents)
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载 Figma 组件失败')
    } finally {
      setIsLoading(false)
    }
  }, [isConnected])

  const loadStyles = useCallback(async (targetFileKey: string) => {
    if (!isConnected) {
      setError('Not connected to Figma MCP')
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      await new Promise(resolve => setTimeout(resolve, 800))
      // 模拟样式数据
      const mockStyles = {
        'color-primary': {
          name: 'Primary Color',
          type: 'FILL',
          value: '#007AFF',
          description: '主要颜色',
          key: 'color-primary',
          styleType: 'FILL' as const
        },
        'color-secondary': {
          name: 'Secondary Color',
          type: 'FILL',
          value: '#5856D6',
          description: '次要颜色',
          key: 'color-secondary',
          styleType: 'FILL' as const
        },
        'text-heading': {
          name: 'Heading Text',
          type: 'TEXT',
          value: {
            fontFamily: 'SF Pro Display',
            fontSize: 24,
            fontWeight: 600
          },
          description: '标题文字样式',
          key: 'text-heading',
          styleType: 'TEXT' as const
        }
      }
      setStyles(mockStyles)
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载 Figma 样式失败')
    } finally {
      setIsLoading(false)
    }
  }, [isConnected])

  const extractTokens = useCallback(async (targetFileKey: string) => {
    if (!isConnected) {
      setError('Not connected to Figma MCP')
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      await new Promise(resolve => setTimeout(resolve, 1200))
      // 模拟设计令牌数据
      const mockTokens = {
        colors: {
          primary: '#007AFF',
          secondary: '#5856D6',
          success: '#34C759',
          warning: '#FF9500',
          danger: '#FF3B30',
          background: '#F2F2F7',
          surface: '#FFFFFF',
          text: '#000000'
        },
        spacing: {
          xs: '4px',
          sm: '8px',
          md: '16px',
          lg: '24px',
          xl: '32px'
        },
        typography: {
          heading: {
            fontFamily: 'SF Pro Display',
            fontSize: '24px',
            fontWeight: 600
          },
          body: {
            fontFamily: 'SF Pro Text',
            fontSize: '16px',
            fontWeight: 400
          }
        }
      }
      setDesignTokens(mockTokens)
    } catch (err) {
      setError(err instanceof Error ? err.message : '提取设计令牌失败')
    } finally {
      setIsLoading(false)
    }
  }, [isConnected])

  const generateComponent = useCallback(async (targetFileKey: string, componentKey: string): Promise<string> => {
    if (!isConnected) {
      throw new Error('Not connected to Figma MCP')
    }

    try {
      setIsLoading(true)
      setError(null)
      await new Promise(resolve => setTimeout(resolve, 2000))
      // 模拟生成的组件代码
      const mockCode = `import React from 'react'
import { styled } from '@stitches/react'

const ${componentKey.charAt(0).toUpperCase() + componentKey.slice(1)} = styled('div', {
  padding: '12px 24px',
  borderRadius: '8px',
  backgroundColor: '#007AFF',
  color: 'white',
  border: 'none',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: 500,
  
  '&:hover': {
    backgroundColor: '#0056CC'
  }
})

export default ${componentKey.charAt(0).toUpperCase() + componentKey.slice(1)}`
      return mockCode
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '生成组件代码失败'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [isConnected])

  const exportImages = useCallback(async (
    targetFileKey: string, 
    nodeIds: string[], 
    format: 'jpg' | 'png' | 'svg' | 'pdf' = 'png',
    scale: number = 1
  ): Promise<Record<string, string>> => {
    if (!isConnected) {
      throw new Error('Not connected to Figma MCP')
    }

    try {
      setIsLoading(true)
      setError(null)
      await new Promise(resolve => setTimeout(resolve, 1500))
      // 模拟导出的图片数据
      const mockImages: Record<string, string> = {}
      nodeIds.forEach((nodeId, index) => {
        mockImages[nodeId] = `https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=ui%20component%20${index + 1}&image_size=square`
      })
      return mockImages
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '导出图片失败'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [isConnected])

  const parseDesignFromUrl = useCallback(async (figmaUrl: string, requirements?: string): Promise<string> => {
    if (!isConnected) {
      throw new Error('Not connected to Figma MCP')
    }

    try {
      setIsLoading(true)
      setError(null)
      
      // 使用设计解析器解析 Figma URL
      const parsedDesign = await figmaDesignParser.parseFromUrl(figmaUrl)
      
      // 生成组件代码
      const componentCode = await figmaDesignParser.generateComponent(parsedDesign, requirements)
      
      return componentCode
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '解析设计失败'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [isConnected])

  // 自动连接
  useEffect(() => {
    if (autoConnect && !isConnected) {
      connect()
    }
  }, [autoConnect, isConnected, connect])

  // 自动加载文件
  useEffect(() => {
    if (fileKey && isConnected && !fileData) {
      loadFile(fileKey)
    }
  }, [fileKey, isConnected, fileData, loadFile])

  // 清理连接
  useEffect(() => {
    return () => {
      if (isConnected) {
        disconnect()
      }
    }
  }, [])

  return {
    isConnected,
    isLoading,
    error,
    fileData,
    components,
    styles,
    designTokens,
    connect,
    disconnect,
    loadFile,
    loadComponents,
    loadStyles,
    extractTokens,
    generateComponent,
    exportImages,
    parseDesignFromUrl
  }
}

// 便捷的 Hook 用于快速加载 Figma 文件
export const useFigmaFile = (fileKey: string) => {
  return useFigma({ fileKey, autoConnect: true })
}

// 便捷的 Hook 用于设计令牌
export const useFigmaDesignTokens = (fileKey: string) => {
  const figma = useFigma({ autoConnect: true })
  
  useEffect(() => {
    if (figma.isConnected && fileKey && !figma.designTokens) {
      figma.extractTokens(fileKey)
    }
  }, [figma.isConnected, fileKey, figma.designTokens])
  
  return {
    designTokens: figma.designTokens,
    isLoading: figma.isLoading,
    error: figma.error
  }
}