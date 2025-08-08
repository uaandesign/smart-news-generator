import React, { useState, useEffect } from 'react'
import { Card, Button, Alert, Steps, Typography, Space, Tag, Divider, List, Modal } from '@arco-design/web-react'
import { RefreshCw, Check, X, AlertTriangle, Info, Settings } from 'lucide-react'
import { useFigma } from '../hooks/useFigma'

const { Title, Text, Paragraph } = Typography
const Step = Steps.Step

interface DiagnosticResult {
  step: string
  status: 'success' | 'error' | 'warning' | 'pending'
  message: string
  details?: string
  solution?: string
}

const FigmaDiagnostic: React.FC = () => {
  const [diagnosticResults, setDiagnosticResults] = useState<DiagnosticResult[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [showSolutions, setShowSolutions] = useState(false)
  const figma = useFigma()

  const diagnosticSteps = [
    {
      key: 'env_check',
      name: '环境变量检查',
      description: '检查 Figma Token 和 File Key 配置'
    },
    {
      key: 'token_format',
      name: 'Token 格式验证',
      description: '验证 Figma Token 格式是否正确'
    },
    {
      key: 'network_test',
      name: '网络连接测试',
      description: '测试到 Figma API 的网络连接'
    },
    {
      key: 'api_auth',
      name: 'API 认证测试',
      description: '验证 Token 权限和文件访问'
    },
    {
      key: 'mcp_service',
      name: 'MCP 服务状态',
      description: '检查 Figma MCP 服务运行状态'
    }
  ]

  const runDiagnostic = async () => {
    setIsRunning(true)
    setDiagnosticResults([])
    const results: DiagnosticResult[] = []

    // 1. 环境变量检查
    const token = import.meta.env.VITE_FIGMA_ACCESS_TOKEN
    const fileKey = import.meta.env.VITE_FIGMA_FILE_KEY
    
    if (!token || !fileKey) {
      results.push({
        step: '环境变量检查',
        status: 'error',
        message: '缺少必要的环境变量',
        details: `Token: ${token ? '已配置' : '未配置'}, File Key: ${fileKey ? '已配置' : '未配置'}`,
        solution: '运行 npm run figma:setup 重新配置'
      })
    } else {
      results.push({
        step: '环境变量检查',
        status: 'success',
        message: '环境变量配置正常',
        details: `Token: ${token.slice(0, 10)}..., File Key: ${fileKey.slice(0, 8)}...`
      })
    }
    setDiagnosticResults([...results])
    await new Promise(resolve => setTimeout(resolve, 500))

    // 2. Token 格式验证
    if (token) {
      if (token.startsWith('figd_') && token.length > 20) {
        results.push({
          step: 'Token 格式验证',
          status: 'success',
          message: 'Token 格式正确',
          details: 'Personal Access Token 格式验证通过'
        })
      } else {
        results.push({
          step: 'Token 格式验证',
          status: 'error',
          message: 'Token 格式不正确',
          details: 'Personal Access Token 应以 figd_ 开头',
          solution: '请检查 Token 是否为有效的 Figma Personal Access Token'
        })
      }
    } else {
      results.push({
        step: 'Token 格式验证',
        status: 'error',
        message: 'Token 未配置',
        solution: '请先配置 Figma Personal Access Token'
      })
    }
    setDiagnosticResults([...results])
    await new Promise(resolve => setTimeout(resolve, 500))

    // 3. 网络连接测试
    try {
      const response = await fetch('https://api.figma.com', {
        method: 'HEAD',
        signal: AbortSignal.timeout(10000)
      })
      results.push({
        step: '网络连接测试',
        status: 'success',
        message: '网络连接正常',
        details: `状态码: ${response.status}`
      })
    } catch (error: any) {
      results.push({
        step: '网络连接测试',
        status: 'error',
        message: '网络连接失败',
        details: error.message,
        solution: '请检查网络连接、防火墙设置或代理配置'
      })
    }
    setDiagnosticResults([...results])
    await new Promise(resolve => setTimeout(resolve, 500))

    // 4. API 认证测试
    if (token && fileKey) {
      try {
        const response = await fetch(`https://api.figma.com/v1/files/${fileKey}`, {
          headers: {
            'X-Figma-Token': token
          },
          signal: AbortSignal.timeout(15000)
        })
        
        if (response.ok) {
          results.push({
            step: 'API 认证测试',
            status: 'success',
            message: 'API 认证成功',
            details: '成功访问 Figma 文件'
          })
        } else {
          let solution = ''
          switch (response.status) {
            case 401:
              solution = '请检查 Token 是否正确或已过期，重新生成 Token'
              break
            case 403:
              solution = '请检查 Token 权限，确保包含文件访问权限'
              break
            case 404:
              solution = '请检查 File Key 是否正确，确保文件存在且有访问权限'
              break
            default:
              solution = '请联系管理员或稍后重试'
          }
          
          results.push({
            step: 'API 认证测试',
            status: 'error',
            message: `API 认证失败 (${response.status})`,
            details: response.statusText,
            solution
          })
        }
      } catch (error: any) {
        results.push({
          step: 'API 认证测试',
          status: 'error',
          message: 'API 请求失败',
          details: error.message,
          solution: '请检查网络连接或稍后重试'
        })
      }
    } else {
      results.push({
        step: 'API 认证测试',
        status: 'error',
        message: '无法进行认证测试',
        details: '缺少必要的配置信息',
        solution: '请先完成环境变量配置'
      })
    }
    setDiagnosticResults([...results])
    await new Promise(resolve => setTimeout(resolve, 500))

    // 5. MCP 服务状态
    try {
      await figma.connect()
      if (figma.isConnected) {
        results.push({
          step: 'MCP 服务状态',
          status: 'success',
          message: 'MCP 服务连接成功',
          details: 'Figma MCP 集成正常工作'
        })
      } else {
        results.push({
          step: 'MCP 服务状态',
          status: 'warning',
          message: 'MCP 服务连接失败',
          details: figma.error || '使用模拟数据模式',
          solution: '当前使用模拟数据，功能受限'
        })
      }
    } catch (error: any) {
      results.push({
        step: 'MCP 服务状态',
        status: 'error',
        message: 'MCP 服务异常',
        details: error.message,
        solution: '请检查 MCP 服务配置或重启服务'
      })
    }
    
    setDiagnosticResults(results)
    setIsRunning(false)
  }

  const getStatusIcon = (status: DiagnosticResult['status']) => {
    switch (status) {
      case 'success':
        return <Check size={16} className="text-green-500" />
      case 'error':
        return <X size={16} className="text-red-500" />
      case 'warning':
        return <AlertTriangle size={16} className="text-yellow-500" />
      default:
        return <Info size={16} className="text-blue-500" />
    }
  }

  const getStatusColor = (status: DiagnosticResult['status']) => {
    switch (status) {
      case 'success':
        return 'green'
      case 'error':
        return 'red'
      case 'warning':
        return 'orange'
      default:
        return 'blue'
    }
  }

  const hasErrors = diagnosticResults.some(result => result.status === 'error')
  const hasWarnings = diagnosticResults.some(result => result.status === 'warning')

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Title heading={3}>Figma 连接诊断</Title>
          <Text type="secondary">诊断和解决 Figma MCP 集成问题</Text>
        </div>

        <Card className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Title heading={5}>诊断步骤</Title>
            <Button
              type="primary"
              icon={<RefreshCw size={16} />}
              onClick={runDiagnostic}
              loading={isRunning}
            >
              {isRunning ? '诊断中...' : '开始诊断'}
            </Button>
          </div>
          
          <Steps direction="vertical" current={diagnosticResults.length - 1}>
            {diagnosticSteps.map((step, index) => {
              const result = diagnosticResults.find(r => r.step === step.name)
              return (
                <Step
                  key={step.key}
                  title={step.name}
                  description={step.description}
                  status={result ? (result.status === 'success' ? 'finish' : 'error') : 'wait'}
                />
              )
            })}
          </Steps>
        </Card>

        {diagnosticResults.length > 0 && (
          <Card>
            <div className="flex items-center justify-between mb-4">
              <Title heading={5}>诊断结果</Title>
              {(hasErrors || hasWarnings) && (
                <Button
                  type="outline"
                  icon={<Settings size={16} />}
                  onClick={() => setShowSolutions(true)}
                >
                  查看解决方案
                </Button>
              )}
            </div>
            
            <List
              dataSource={diagnosticResults}
              render={(result, index) => (
                <List.Item key={index}>
                  <div className="flex items-start space-x-3 w-full">
                    {getStatusIcon(result.status)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Text className="font-medium">{result.step}</Text>
                        <Tag color={getStatusColor(result.status)} size="small">
                          {result.status === 'success' ? '成功' : 
                           result.status === 'error' ? '失败' : 
                           result.status === 'warning' ? '警告' : '待处理'}
                        </Tag>
                      </div>
                      <Text type="secondary">{result.message}</Text>
                      {result.details && (
                        <div className="mt-1">
                          <Text className="text-xs text-gray-500">{result.details}</Text>
                        </div>
                      )}
                    </div>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        )}

        <Modal
          title="解决方案"
          visible={showSolutions}
          onCancel={() => setShowSolutions(false)}
          footer={[
            <Button key="close" onClick={() => setShowSolutions(false)}>
              关闭
            </Button>
          ]}
          style={{ width: 600 }}
        >
          <div className="space-y-4">
            {diagnosticResults
              .filter(result => result.solution)
              .map((result, index) => (
                <div key={index}>
                  <div className="flex items-center space-x-2 mb-2">
                    {getStatusIcon(result.status)}
                    <Text className="font-medium">{result.step}</Text>
                  </div>
                  <Alert
                    type={result.status === 'error' ? 'error' : 'warning'}
                    content={result.message}
                    showIcon
                  />
                  <Text type="secondary" className="mt-2">{result.solution}</Text>
                  {index < diagnosticResults.filter(r => r.solution).length - 1 && (
                    <Divider />
                  )}
                </div>
              ))
            }
          </div>
        </Modal>
      </div>
    </div>
  )
}

export default FigmaDiagnostic