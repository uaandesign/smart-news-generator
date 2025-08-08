import React, { useState, useEffect } from 'react'
import {
  Card,
  Form,
  Input,
  Button,
  Steps,
  Alert,
  Space,
  Typography,
  Divider,
  Tag,
  Collapse,
  List,
  Modal,
  Message
} from '@arco-design/web-react'
import {
  Check,
  X,
  AlertCircle,
  HelpCircle,
  Copy,
  RefreshCw,
  Settings
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const { Title, Paragraph, Text } = Typography
const { Step } = Steps
const { Item: CollapseItem } = Collapse

interface TokenValidationResult {
  isValid: boolean
  error?: string
  userInfo?: {
    id: string
    handle: string
    img_url: string
    email: string
  }
}

const FigmaTokenConfig: React.FC = () => {
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const [token, setToken] = useState('')
  const [validationResult, setValidationResult] = useState<TokenValidationResult | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const [showInstructions, setShowInstructions] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    // 检查是否已有配置的token
    const existingToken = localStorage.getItem('figma_access_token') || 
                         import.meta.env.VITE_FIGMA_ACCESS_TOKEN
    if (existingToken && existingToken !== 'your_figma_access_token_here') {
      setToken(existingToken)
      form.setFieldValue('token', existingToken)
      validateToken(existingToken)
    }
  }, [])

  const validateToken = async (tokenToValidate: string) => {
    if (!tokenToValidate || tokenToValidate === 'your_figma_access_token_here') {
      setValidationResult({
        isValid: false,
        error: 'Token未配置或使用默认占位符'
      })
      return
    }

    setIsValidating(true)
    try {
      const response = await fetch('https://api.figma.com/v1/me', {
        headers: {
          'X-Figma-Token': tokenToValidate
        }
      })

      if (response.ok) {
        const userInfo = await response.json()
        setValidationResult({
          isValid: true,
          userInfo
        })
        setCurrentStep(2)
      } else {
        let errorMessage = '未知错误'
        switch (response.status) {
          case 401:
            errorMessage = 'Token无效或已过期'
            break
          case 403:
            errorMessage = 'Token权限不足'
            break
          case 429:
            errorMessage = 'API调用频率超限，请稍后重试'
            break
          default:
            errorMessage = `API错误: ${response.status}`
        }
        setValidationResult({
          isValid: false,
          error: errorMessage
        })
      }
    } catch (error) {
      setValidationResult({
        isValid: false,
        error: '网络连接失败，请检查网络设置'
      })
    } finally {
      setIsValidating(false)
    }
  }

  const handleTokenChange = (value: string) => {
    setToken(value)
    setValidationResult(null)
    if (value.length > 10) {
      setCurrentStep(1)
    }
  }

  const handleValidate = () => {
    if (!token) {
      Message.error('请输入Figma Personal Access Token')
      return
    }
    validateToken(token)
  }

  const handleSave = () => {
    if (!validationResult?.isValid) {
      Message.error('请先验证Token有效性')
      return
    }

    // 保存到localStorage
    localStorage.setItem('figma_access_token', token)
    Message.success('Token配置已保存')
    
    // 询问是否跳转到Figma MCP页面
    Modal.confirm({
      title: '配置成功',
      content: 'Token已成功配置并验证。是否立即前往Figma MCP页面开始使用？',
      onOk: () => {
        navigate('/figma-mcp')
      }
    })
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    Message.success('已复制到剪贴板')
  }

  const steps = [
    {
      title: '获取Token',
      description: '从Figma获取Personal Access Token'
    },
    {
      title: '输入Token',
      description: '在下方输入框中粘贴Token'
    },
    {
      title: '验证Token',
      description: '验证Token有效性和权限'
    },
    {
      title: '保存配置',
      description: '保存Token配置并开始使用'
    }
  ]

  const faqItems = [
    {
      key: '1',
      header: '如何获取Figma Personal Access Token？',
      children: (
        <div>
          <Paragraph>
            1. 登录 <Text code>figma.com</Text><br/>
            2. 点击右上角头像，选择 "Settings"<br/>
            3. 在左侧菜单中选择 "Personal access tokens"<br/>
            4. 点击 "Create a new personal access token"<br/>
            5. 输入Token名称（如："MCP Integration"）<br/>
            6. 选择适当的权限范围<br/>
            7. 点击 "Create token" 并复制生成的Token
          </Paragraph>
        </div>
      )
    },
    {
      key: '2',
      header: 'Token需要哪些权限？',
      children: (
        <div>
          <Paragraph>
            为了正常使用Figma MCP功能，Token需要以下权限：
          </Paragraph>
          <List
            size="small"
            dataSource={[
              'File content - Read：读取文件内容',
              'File content - Write：写入文件内容（如果需要）',
              'Library access：访问组件库（可选）'
            ]}
            render={(item) => <List.Item>{item}</List.Item>}
          />
        </div>
      )
    },
    {
      key: '3',
      header: '为什么提示没有文件访问权限？',
      children: (
        <div>
          <Paragraph>
            可能的原因和解决方案：
          </Paragraph>
          <List
            size="small"
            dataSource={[
              '文件是私有的：请确保文件设置为公开或邀请您的账户访问',
              'Token权限不足：检查Token是否有文件读取权限',
              '文件链接错误：确认Figma文件URL是否正确',
              '账户权限：确认您的Figma账户有权限访问该文件'
            ]}
            render={(item) => <List.Item>{item}</List.Item>}
          />
        </div>
      )
    },
    {
      key: '4',
      header: 'Token安全性说明',
      children: (
        <div>
          <Alert
            type="warning"
            title="安全提醒"
            content="Personal Access Token具有重要权限，请妥善保管。不要在公共场所或不安全的环境中暴露Token。"
            style={{ marginBottom: 16 }}
          />
          <Paragraph>
            • Token仅存储在本地浏览器中<br/>
            • 不会上传到任何服务器<br/>
            • 定期更换Token以确保安全<br/>
            • 如果Token泄露，请立即在Figma中撤销
          </Paragraph>
        </div>
      )
    }
  ]

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <Card>
        <div style={{ marginBottom: '24px' }}>
          <Title heading={2}>
            <Settings size={16} style={{ marginRight: '8px' }} />
            Figma Token 配置
          </Title>
          <Paragraph>
            配置您的Figma Personal Access Token以使用Figma MCP功能。
            Token将安全地存储在本地浏览器中，不会上传到任何服务器。
          </Paragraph>
        </div>

        <Steps current={currentStep} style={{ marginBottom: '32px' }}>
          {steps.map((step, index) => (
            <Step key={index} title={step.title} description={step.description} />
          ))}
        </Steps>

        {showInstructions && (
          <Alert
            type="info"
            title="配置指南"
            content="请按照以下步骤配置您的Figma Personal Access Token。如果您已经有Token，可以直接在下方输入并验证。"
            closable
            onClose={() => setShowInstructions(false)}
            style={{ marginBottom: '24px' }}
          />
        )}

        <Card title="Token 配置" style={{ marginBottom: '24px' }}>
          <Form form={form} layout="vertical">
            <Form.Item
              label="Figma Personal Access Token"
              field="token"
              rules={[
                { required: true, message: '请输入Figma Personal Access Token' },
                { minLength: 10, message: 'Token长度不能少于10个字符' }
              ]}
            >
              <Input.Password
                placeholder="请输入您的Figma Personal Access Token"
                value={token}
                onChange={handleTokenChange}
                style={{ marginBottom: '16px' }}
              />
            </Form.Item>

            <Space>
              <Button
                type="primary"
                onClick={handleValidate}
                loading={isValidating}
                disabled={!token || token.length < 10}
              >
                <RefreshCw size={16} />
                验证Token
              </Button>
              
              {validationResult?.isValid && (
                <Button
                  type="outline"
                  status="success"
                  onClick={handleSave}
                >
                  <Check size={16} />
                  保存配置
                </Button>
              )}
            </Space>
          </Form>

          {validationResult && (
            <div style={{ marginTop: '16px' }}>
              {validationResult.isValid ? (
                <Alert
                  type="success"
                  title="Token验证成功"
                  content={
                    <div>
                      <Paragraph style={{ margin: 0 }}>
                        欢迎，{validationResult.userInfo?.handle}！
                        您的Token已通过验证，可以正常使用Figma MCP功能。
                      </Paragraph>
                      {validationResult.userInfo?.email && (
                        <Text type="secondary">
                          邮箱: {validationResult.userInfo.email}
                        </Text>
                      )}
                    </div>
                  }
                />
              ) : (
                <Alert
                  type="error"
                  title="Token验证失败"
                  content={
                    <div>
                      <div>{validationResult.error}</div>
                      <Button size="small" onClick={() => setValidationResult(null)} style={{ marginTop: '8px' }}>
                        重试
                      </Button>
                    </div>
                  }
                />
              )}
            </div>
          )}
        </Card>

        <Card title="快速链接" style={{ marginBottom: '24px' }}>
          <Space wrap>
            <Button
              type="outline"
              onClick={() => window.open('https://www.figma.com/settings', '_blank')}
            >
              打开Figma设置页面
            </Button>
            <Button
              type="outline"
              onClick={() => copyToClipboard('https://www.figma.com/settings')}
            >
              <Copy size={16} />
              复制设置页面链接
            </Button>
            <Button
              type="outline"
              onClick={() => navigate('/figma-mcp')}
              disabled={!validationResult?.isValid}
            >
              前往Figma MCP
            </Button>
          </Space>
        </Card>

        <Card title="常见问题">
          <Collapse accordion>
            {faqItems.map(item => (
              <CollapseItem key={item.key} name={item.key} header={item.header}>
                {item.children}
              </CollapseItem>
            ))}
          </Collapse>
        </Card>
      </Card>
    </div>
  )
}

export default FigmaTokenConfig