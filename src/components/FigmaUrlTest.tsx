import React, { useState } from 'react'
import { Button, Input, Card, Typography, Space, Alert, Message } from '@arco-design/web-react'
import { Play, Check, X } from 'lucide-react'

const { Title, Text } = Typography

interface TestResult {
  url: string
  success: boolean
  fileId?: string
  error?: string
}

const FigmaUrlTest: React.FC = () => {
  const [testUrl, setTestUrl] = useState('https://www.figma.com/design/pAFL1zPFlNGUrhxilhjaxP/feilianAImcpTestLink?node-id=1-55879&t=KUcEJsMX1IMoBzL0-1')
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [loading, setLoading] = useState(false)

  const testUrlParsing = async () => {
    setLoading(true)
    const results: TestResult[] = []

    // 测试用户提供的URL
    const testUrls = [
      testUrl,
      'https://www.figma.com/file/abc123/test-file',
      'https://www.figma.com/design/xyz789/design-file',
      'https://www.figma.com/proto/def456/prototype-file',
      'https://figma.com/file/ghi789/simple-url',
      'invalid-url'
    ]

    for (const url of testUrls) {
      try {
        console.log('测试URL:', url)
        
        // 验证Figma URL格式
        if (!url.includes('figma.com')) {
          throw new Error('不是有效的Figma链接')
        }
        
        // 提取文件ID - 支持多种Figma URL格式
        const urlMatch = url.match(/figma\.com\/(?:file|design|proto)\/([a-zA-Z0-9_-]+)/)
        if (!urlMatch) {
          throw new Error(`无法从URL中提取Figma文件ID: ${url}`)
        }
        
        const fileId = urlMatch[1]
        console.log('成功提取文件ID:', fileId)
        
        results.push({
          url,
          success: true,
          fileId
        })
        
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '未知错误'
        console.error('URL解析失败:', errorMessage)
        
        results.push({
          url,
          success: false,
          error: errorMessage
        })
      }
    }

    setTestResults(results)
    setLoading(false)
    
    const successCount = results.filter(r => r.success).length
    Message.info(`测试完成: ${successCount}/${results.length} 个URL解析成功`)
  }

  const testFigmaApi = async () => {
    if (!testUrl) {
      Message.error('请输入测试URL')
      return
    }

    setLoading(true)
    try {
      // 提取文件ID
      const urlMatch = testUrl.match(/figma\.com\/(?:file|design|proto)\/([a-zA-Z0-9_-]+)/)
      if (!urlMatch) {
        throw new Error('无法提取文件ID')
      }
      const fileId = urlMatch[1]
      
      // 检查环境变量
      const token = import.meta.env.VITE_FIGMA_ACCESS_TOKEN
      if (!token || token === 'your_figma_access_token_here') {
        throw new Error('Figma Access Token未配置，请在.env文件中设置VITE_FIGMA_ACCESS_TOKEN')
      }
      
      // 调用Figma API
      const response = await fetch(`https://api.figma.com/v1/files/${fileId}`, {
        headers: {
          'X-Figma-Token': token
        },
        signal: AbortSignal.timeout(10000)
      })
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Figma Access Token无效或已过期')
        } else if (response.status === 403) {
          throw new Error('没有访问此Figma文件的权限')
        } else if (response.status === 404) {
          throw new Error('Figma文件不存在或已被删除')
        } else {
          throw new Error(`Figma API错误: ${response.status}`)
        }
      }
      
      const fileData = await response.json()
      Message.success(`成功获取Figma文件: ${fileData.name}`)
      console.log('Figma文件数据:', fileData)
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '未知错误'
      Message.error(`API测试失败: ${errorMessage}`)
      console.error('API测试错误:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <Title heading={2}>Figma URL 解析测试</Title>
      <Text type="secondary">测试Figma URL解析功能是否正常工作</Text>
      
      <Card title="URL测试" style={{ marginTop: '24px' }}>
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div>
            <Text>测试URL:</Text>
            <Input
              value={testUrl}
              onChange={setTestUrl}
              placeholder="输入Figma文件URL"
              style={{ marginTop: '8px' }}
            />
          </div>
          
          <Space>
            <Button 
              type="primary" 
              icon={<Play size={16} />}
              loading={loading}
              onClick={testUrlParsing}
            >
              测试URL解析
            </Button>
            <Button 
              type="outline" 
              loading={loading}
              onClick={testFigmaApi}
            >
              测试Figma API
            </Button>
          </Space>
        </Space>
      </Card>
      
      {testResults.length > 0 && (
        <Card title="测试结果" style={{ marginTop: '24px' }}>
          <Space direction="vertical" style={{ width: '100%' }} size="medium">
            {testResults.map((result, index) => (
              <Alert
                key={index}
                type={result.success ? 'success' : 'error'}
                title={
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {result.success ? <Check size={16} /> : <X size={16} />}
                    <span style={{ marginLeft: '8px' }}>
                      {result.success ? '解析成功' : '解析失败'}
                    </span>
                  </div>
                }
                content={
                  <div>
                    <Text code style={{ fontSize: '12px' }}>{result.url}</Text>
                    {result.success && result.fileId && (
                      <div style={{ marginTop: '4px' }}>
                        <Text type="secondary">文件ID: </Text>
                        <Text code>{result.fileId}</Text>
                      </div>
                    )}
                    {!result.success && result.error && (
                      <div style={{ marginTop: '4px' }}>
                        <Text type="secondary">错误: </Text>
                        <Text>{result.error}</Text>
                      </div>
                    )}
                  </div>
                }
              />
            ))}
          </Space>
        </Card>
      )}
      
      <Card title="环境检查" style={{ marginTop: '24px' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <div>
            <Text>Figma Access Token: </Text>
            <Text code>
              {import.meta.env.VITE_FIGMA_ACCESS_TOKEN ? 
                (import.meta.env.VITE_FIGMA_ACCESS_TOKEN === 'your_figma_access_token_here' ? 
                  '未配置 (请在.env文件中设置)' : 
                  '已配置 ✓'
                ) : 
                '未设置'
              }
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  )
}

export default FigmaUrlTest