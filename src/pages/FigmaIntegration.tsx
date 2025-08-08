import React, { useState } from 'react'
import { Card, Button, Input, Form, Space, Typography, Alert, Table, Tag, Modal, Message, Divider, Upload, Progress } from '@arco-design/web-react'
import { Plus, RefreshCw, Download, Eye, Code, Palette, Type, Image } from 'lucide-react'
import { useFigma } from '../hooks/useFigma'

const { Title, Text, Paragraph } = Typography
const { TextArea } = Input

const FigmaIntegration: React.FC = () => {
  const [form] = Form.useForm()
  const [fileKey, setFileKey] = useState('')
  const [accessToken, setAccessToken] = useState('')
  const [showTokenModal, setShowTokenModal] = useState(false)
  const [generatedCode, setGeneratedCode] = useState('')
  const [showCodeModal, setShowCodeModal] = useState(false)
  
  const figma = useFigma()

  // 配置 Figma 访问
  const handleConfigureFigma = async () => {
    if (!accessToken) {
      setShowTokenModal(true)
      return
    }
    
    try {
      // 这里应该更新环境变量或配置
      Message.success('Figma 配置已更新，请重新连接')
    } catch (error) {
      Message.error('配置失败')
    }
  }

  // 连接到 Figma MCP
  const handleConnect = async () => {
    try {
      await figma.connect()
      Message.success('已连接到 Figma MCP 服务')
    } catch (error) {
      Message.error('连接失败，请检查配置')
    }
  }

  // 加载 Figma 文件
  const handleLoadFile = async () => {
    if (!fileKey) {
      Message.warning('请输入 Figma 文件 Key')
      return
    }
    
    try {
      await Promise.all([
        figma.loadFile(fileKey),
        figma.loadComponents(fileKey),
        figma.loadStyles(fileKey),
        figma.extractTokens(fileKey)
      ])
      Message.success('Figma 文件数据加载完成')
    } catch (error) {
      Message.error('加载失败，请检查文件 Key 和权限')
    }
  }

  // 生成组件代码
  const handleGenerateComponent = async (componentKey: string, componentName: string) => {
    try {
      const code = await figma.generateComponent(fileKey, componentKey)
      setGeneratedCode(code)
      setShowCodeModal(true)
    } catch (error) {
      Message.error('代码生成失败')
    }
  }

  // 组件表格列定义
  const componentColumns = [
    {
      title: '组件名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <Text bold>{name}</Text>
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      render: (desc: string) => desc || <Text type="secondary">无描述</Text>
    },
    {
      title: '操作',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space>
          <Button 
            size="small" 
            icon={<Code size={16} />}
            onClick={() => handleGenerateComponent(record.key, record.name)}
          >
            生成代码
          </Button>
          <Button size="small" icon={<Eye size={16} />}>预览</Button>
        </Space>
      )
    }
  ]

  // 样式表格列定义
  const styleColumns = [
    {
      title: '样式名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <Text bold>{name}</Text>
    },
    {
      title: '类型',
      dataIndex: 'styleType',
      key: 'styleType',
      render: (type: string) => {
        const colorMap = {
          'FILL': 'blue',
          'TEXT': 'green',
          'EFFECT': 'purple',
          'GRID': 'orange'
        }
        return <Tag color={colorMap[type as keyof typeof colorMap]}>{type}</Tag>
      }
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      render: (desc: string) => desc || <Text type="secondary">无描述</Text>
    }
  ]

  const componentData = figma.components ? Object.entries(figma.components).map(([key, component]) => ({
    key,
    ...component
  })) : []

  const styleData = figma.styles ? Object.entries(figma.styles).map(([key, style]) => ({
    key,
    ...style
  })) : []

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Title heading={4} className="mb-2">Figma MCP 集成</Title>
          <Text type="secondary">通过 Model Context Protocol 连接 Figma，实现设计稿到代码的无缝转换</Text>
        </div>
      </div>

      {/* 连接状态 */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <Title heading={6}>连接状态</Title>
          <Space>
            <Button 
              type="outline" 
              icon={<RefreshCw size={16} />}
              onClick={handleConnect}
              loading={figma.isLoading}
            >
              {figma.isConnected ? '重新连接' : '连接 MCP'}
            </Button>
            <Button 
              type="primary" 
              onClick={handleConfigureFigma}
            >
              配置 Figma
            </Button>
          </Space>
        </div>
        
        {figma.isConnected ? (
          <Alert type="success" content="已连接到 Figma MCP 服务" />
        ) : (
          <Alert type="warning" content="未连接到 Figma MCP 服务" />
        )}
        
        {figma.error && (
          <Alert type="error" content={figma.error} className="mt-2" />
        )}
      </Card>

      {/* 文件加载 */}
      <Card>
        <Title heading={6} className="mb-4">加载 Figma 文件</Title>
        <Form form={form} layout="vertical">
          <Form.Item label="Figma 文件 Key" required>
            <Input 
              placeholder="请输入 Figma 文件 Key（从 URL 中提取）"
              value={fileKey}
              onChange={setFileKey}
            />
          </Form.Item>
          <Form.Item>
            <Button 
              type="primary" 
              icon={<Download size={16} />}
              onClick={handleLoadFile}
              loading={figma.isLoading}
              disabled={!figma.isConnected}
            >
              加载文件数据
            </Button>
          </Form.Item>
        </Form>
        
        {figma.fileData && (
          <div className="mt-4 p-4 bg-gray-50 rounded">
            <Text bold>文件信息：</Text>
            <div className="mt-2">
              <Text>名称：{figma.fileData.name}</Text><br/>
              <Text>版本：{figma.fileData.version}</Text><br/>
              <Text>最后修改：{figma.fileData.lastModified}</Text>
            </div>
          </div>
        )}
      </Card>

      {/* 组件列表 */}
      {componentData.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <Title heading={6}>Figma 组件</Title>
            <Tag color="blue">{componentData.length} 个组件</Tag>
          </div>
          <Table 
            columns={componentColumns}
            data={componentData}
            pagination={{ pageSize: 10 }}
            rowKey="key"
          />
        </Card>
      )}

      {/* 样式列表 */}
      {styleData.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <Title heading={6}>设计样式</Title>
            <Tag color="green">{styleData.length} 个样式</Tag>
          </div>
          <Table 
            columns={styleColumns}
            data={styleData}
            pagination={{ pageSize: 10 }}
            rowKey="key"
          />
        </Card>
      )}

      {/* 设计令牌 */}
      {figma.designTokens && (
        <Card>
          <Title heading={6} className="mb-4">设计令牌</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border rounded">
              <div className="flex items-center mb-2">
                <Palette size={16} className="mr-2" />
                <Text bold>颜色</Text>
              </div>
              <Text type="secondary">{Object.keys(figma.designTokens.colors || {}).length} 个颜色令牌</Text>
            </div>
            <div className="p-4 border rounded">
              <div className="flex items-center mb-2">
                <Type size={16} className="mr-2" />
                <Text bold>字体</Text>
              </div>
              <Text type="secondary">{Object.keys(figma.designTokens.typography || {}).length} 个字体样式</Text>
            </div>
            <div className="p-4 border rounded">
              <div className="flex items-center mb-2">
                <Image size={16} className="mr-2" />
                <Text bold>阴影</Text>
              </div>
              <Text type="secondary">{Object.keys(figma.designTokens.shadows || {}).length} 个阴影效果</Text>
            </div>
          </div>
        </Card>
      )}

      {/* 配置 Token 模态框 */}
      <Modal
        title="配置 Figma Access Token"
        visible={showTokenModal}
        onCancel={() => setShowTokenModal(false)}
        onOk={() => {
          handleConfigureFigma()
          setShowTokenModal(false)
        }}
      >
        <Form layout="vertical">
          <Form.Item label="Figma Personal Access Token" required>
            <Input.Password 
              placeholder="请输入您的 Figma Personal Access Token"
              value={accessToken}
              onChange={setAccessToken}
            />
          </Form.Item>
          <Alert 
            type="info" 
            content={
              <div>
                <Text>获取 Token 步骤：</Text>
                <ol className="mt-2 ml-4">
                  <li>访问 Figma Settings → Account → Personal access tokens</li>
                  <li>点击 "Generate new token"</li>
                  <li>复制生成的 token</li>
                </ol>
              </div>
            }
          />
        </Form>
      </Modal>

      {/* 生成代码模态框 */}
      <Modal
        title="生成的组件代码"
        visible={showCodeModal}
        onCancel={() => setShowCodeModal(false)}
        footer={[
          <Button key="copy" onClick={() => {
            navigator.clipboard.writeText(generatedCode)
            Message.success('代码已复制到剪贴板')
          }}>
            复制代码
          </Button>,
          <Button key="close" onClick={() => setShowCodeModal(false)}>
            关闭
          </Button>
        ]}
        style={{ width: '80%', maxWidth: '800px' }}
      >
        <TextArea 
          value={generatedCode}
          readOnly
          autoSize={{ minRows: 10, maxRows: 30 }}
          style={{ fontFamily: 'Monaco, Consolas, monospace' }}
        />
      </Modal>

      {/* 使用说明 */}
      <Card>
        <Title heading={6} className="mb-4">使用说明</Title>
        <div className="space-y-4">
          <div>
            <Text bold>1. 配置 Figma 访问权限</Text>
            <Paragraph className="ml-4 mt-1">
              首先需要获取 Figma Personal Access Token 并配置到系统中。
            </Paragraph>
          </div>
          <div>
            <Text bold>2. 连接 MCP 服务</Text>
            <Paragraph className="ml-4 mt-1">
              点击"连接 MCP"按钮启动 Figma MCP 服务器。
            </Paragraph>
          </div>
          <div>
            <Text bold>3. 加载设计文件</Text>
            <Paragraph className="ml-4 mt-1">
              输入 Figma 文件 Key（从 Figma 文件 URL 中提取）并加载文件数据。
            </Paragraph>
          </div>
          <div>
            <Text bold>4. 生成代码</Text>
            <Paragraph className="ml-4 mt-1">
              选择组件并生成对应的 React 代码，实现设计稿到代码的转换。
            </Paragraph>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default FigmaIntegration