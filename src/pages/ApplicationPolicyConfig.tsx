import React, { useState } from 'react'
import { Card, Form, Input, Switch, Radio, Button, Select, Tag, Table, Space, Typography, TimePicker, Checkbox, Modal, Drawer, Tree, Message, Progress, Divider } from '@arco-design/web-react'
import { Plus, Trash2, Edit, X, Check, User, Monitor, Smartphone, Clock, Bell, ChevronDown, ChevronRight, ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const { Title, Text } = Typography
const { Option } = Select
const { TextArea } = Input
const RadioGroup = Radio.Group
const CheckboxGroup = Checkbox.Group

interface Application {
  id: string
  name: string
  category: string
  source: string
  risk: 'high' | 'medium' | 'low'
  version?: string
  description?: string
}

const ApplicationPolicyConfig: React.FC = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [scopeMode, setScopeMode] = useState('all')
  const [controlMode, setControlMode] = useState('blacklist')
  const [timeMode, setTimeMode] = useState('allday')
  const [selectedApps, setSelectedApps] = useState<Application[]>([])
  const [scopeDrawerVisible, setScopeDrawerVisible] = useState(false)
  const [appDrawerVisible, setAppDrawerVisible] = useState(false)
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['技术部', '产品部'])
  const [excludedScopes, setExcludedScopes] = useState<string[]>(['实习生'])
  const [endpointType, setEndpointType] = useState('all')
  const [controlMethod, setControlMethod] = useState('block')
  const [alertEnabled, setAlertEnabled] = useState(true)

  // Mock应用数据
  const mockApplications: Application[] = [
    { id: '1', name: '微信电脑版', category: '即时通讯', source: '腾讯', risk: 'low', version: '3.9.5', description: '微信电脑版客户端' },
    { id: '2', name: 'QQ', category: '即时通讯', source: '腾讯', risk: 'medium', version: '9.7.8', description: 'QQ即时通讯软件' },
    { id: '3', name: 'Foxmail', category: '邮件客户端', source: '腾讯', risk: 'low', version: '7.2.23', description: '邮件客户端软件' },
    { id: '4', name: '钉钉', category: '办公协作', source: '阿里巴巴', risk: 'low', version: '7.0.40', description: '企业级智能移动办公平台' },
    { id: '5', name: '飞书', category: '办公协作', source: '字节跳动', risk: 'low', version: '6.15.8', description: '先进企业协作与管理平台' },
    { id: '6', name: 'Telegram', category: '即时通讯', source: '第三方', risk: 'high', version: '4.9.3', description: '即时通讯软件' },
    { id: '7', name: 'Discord', category: '即时通讯', source: '第三方', risk: 'medium', version: '1.0.9', description: '语音和文字聊天应用' }
  ]

  // Mock组织架构数据
  const mockOrgTree = [
    {
      title: '全公司',
      key: 'company',
      children: [
        {
          title: '技术部',
          key: 'tech',
          children: [
            { title: '前端组', key: 'frontend' },
            { title: '后端组', key: 'backend' },
            { title: '测试组', key: 'test' }
          ]
        },
        {
          title: '产品部',
          key: 'product',
          children: [
            { title: '产品经理', key: 'pm' },
            { title: '设计师', key: 'design' }
          ]
        },
        {
          title: '市场部',
          key: 'marketing',
          children: [
            { title: '市场推广', key: 'promotion' },
            { title: '商务合作', key: 'business' }
          ]
        }
      ]
    }
  ]

  const handleSave = () => {
    form.validate().then((values) => {
      const policyData = {
        ...values,
        scopeMode,
        controlMode,
        timeMode,
        selectedApps,
        selectedScopes,
        excludedScopes
      }
      console.log('保存策略数据:', policyData)
      Message.success('策略保存成功')
      navigate('/policy-center')
    }).catch((error) => {
      Message.error('请完善必填信息')
    })
  }

  const handleCancel = () => {
    navigate('/policy-center')
  }

  const handleAddScope = () => {
    setScopeDrawerVisible(true)
  }

  const handleAddApplication = () => {
    setAppDrawerVisible(true)
  }

  const handleRemoveScope = (scope: string, type: 'include' | 'exclude') => {
    if (type === 'include') {
      setSelectedScopes(selectedScopes.filter(s => s !== scope))
    } else {
      setExcludedScopes(excludedScopes.filter(s => s !== scope))
    }
  }

  const handleRemoveApp = (appId: string) => {
    setSelectedApps(selectedApps.filter(app => app.id !== appId))
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'red'
      case 'medium': return 'orange'
      case 'low': return 'green'
      default: return 'blue'
    }
  }

  const appColumns = [
    {
      title: '应用名称',
      dataIndex: 'name',
      key: 'name',
      width: 140,
      render: (name: string, record: Application) => (
        <div>
          <div style={{ fontWeight: 500, fontSize: '13px' }}>{name}</div>
          <div style={{ color: '#86909c', fontSize: '11px' }}>{record.description}</div>
        </div>
      )
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      width: 100,
      render: (category: string) => (
        <Text style={{ fontSize: '12px' }}>{category}</Text>
      )
    },
    {
      title: '版本',
      dataIndex: 'version',
      key: 'version',
      width: 80,
      render: (version: string) => (
        <Text style={{ fontSize: '12px' }}>{version}</Text>
      )
    },
    {
      title: '来源',
      dataIndex: 'source',
      key: 'source',
      width: 100,
      render: (source: string) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ 
            width: '6px', 
            height: '6px', 
            borderRadius: '50%', 
            backgroundColor: source === '腾讯' ? '#00d4aa' : source === '阿里巴巴' ? '#ff7d00' : source === '字节跳动' ? '#1890ff' : '#f53f3f',
            marginRight: '6px' 
          }}></div>
          <Text style={{ fontSize: '12px' }}>{source}</Text>
        </div>
      )
    },
    {
      title: '风险等级',
      dataIndex: 'risk',
      key: 'risk',
      width: 80,
      render: (risk: string) => (
        <Tag color={getRiskColor(risk)} size="small" style={{ fontSize: '10px' }}>
          {risk === 'high' ? '高风险' : risk === 'medium' ? '中风险' : '低风险'}
        </Tag>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 80,
      render: (_: any, record: Application) => (
        <Button type="text" size="mini" onClick={() => handleRemoveApp(record.id)} style={{ fontSize: '11px', padding: '2px 6px' }}>
          移除
        </Button>
      )
    }
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* 顶部标题栏 */}
      <div style={{ 
        padding: '16px 24px', 
        borderBottom: '1px solid #e5e6eb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <ChevronLeft size={16} style={{ marginRight: '8px', cursor: 'pointer' }} onClick={handleCancel} />
          <Title heading={5} style={{ margin: 0 }}>应用全生命周期管控策略</Title>
          <Text style={{ marginLeft: '8px', color: '#86909c' }}>- 新建策略</Text>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#1890ff' }}></div>
            <Text style={{ fontSize: '12px' }}>策略配置</Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#d9d9d9' }}></div>
            <Text style={{ fontSize: '12px', color: '#86909c' }}>策略预览</Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#d9d9d9' }}></div>
            <Text style={{ fontSize: '12px', color: '#86909c' }}>完成配置</Text>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        <Form form={form} layout="vertical" size="default">
          {/* 1. 策略信息 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                backgroundColor: '#1890ff', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '12px', 
                fontWeight: 'bold',
                marginRight: '8px'
              }}>1</div>
              <Title heading={6} style={{ margin: 0 }}>策略信息</Title>
            </div>
            
            <Card style={{ backgroundColor: '#fafbfc', border: '1px solid #e5e6eb' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <Form.Item
                  label="策略名称"
                  field="policyName"
                  rules={[{ required: true, message: '请输入策略名称' }]}
                >
                  <Input placeholder="请输入策略名称" defaultValue="应用全生命周期管控策略" />
                </Form.Item>
                <Form.Item label="是否启用" field="enabled">
                  <Switch defaultChecked />
                </Form.Item>
              </div>
              <Form.Item label="策略描述" field="description">
                <TextArea placeholder="请输入策略描述（可选）" rows={3} defaultValue="对企业内部应用的安装、使用、卸载等全生命周期进行管控，确保应用使用的安全性和合规性。" />
              </Form.Item>
            </Card>
          </div>

          {/* 2. 生效范围 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                backgroundColor: '#1890ff', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '12px', 
                fontWeight: 'bold',
                marginRight: '8px'
              }}>2</div>
              <Title heading={6} style={{ margin: 0 }}>生效范围</Title>
            </div>
            
            <Card style={{ backgroundColor: '#fafbfc', border: '1px solid #e5e6eb' }}>
              <Form.Item label="范围模式" field="scopeMode">
                <RadioGroup value={scopeMode} onChange={setScopeMode}>
                  <Radio value="all">全部成员</Radio>
                  <Radio value="specified">指定范围</Radio>
                </RadioGroup>
              </Form.Item>
              
              {scopeMode === 'specified' && (
                <>
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                      <Text style={{ marginRight: '8px', fontSize: '13px' }}>应用到：</Text>
                      <Button type="primary" size="small" onClick={handleAddScope}>
                        <Plus size={16} />添加范围
                      </Button>
                    </div>
                    <Space wrap>
                      {selectedScopes.map(scope => (
                        <Tag key={scope} closable onClose={() => handleRemoveScope(scope, 'include')} style={{ fontSize: '11px' }}>
                          {scope}
                        </Tag>
                      ))}
                    </Space>
                  </div>
                  
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                      <Text style={{ marginRight: '8px', fontSize: '13px' }}>不应用到：</Text>
                      <Button size="small" onClick={handleAddScope}>
                        <Plus size={16} />添加例外
                      </Button>
                    </div>
                    <Space wrap>
                      {excludedScopes.map(scope => (
                        <Tag key={scope} color="red" closable onClose={() => handleRemoveScope(scope, 'exclude')} style={{ fontSize: '11px' }}>
                          {scope}
                        </Tag>
                      ))}
                    </Space>
                  </div>
                </>
              )}
            </Card>
          </div>

          {/* 3. 应用管控 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                backgroundColor: '#1890ff', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '12px', 
                fontWeight: 'bold',
                marginRight: '8px'
              }}>3</div>
              <Title heading={6} style={{ margin: 0 }}>应用管控</Title>
              <Button 
                type="text" 
                size="small" 
                style={{ marginLeft: 'auto', color: '#1890ff', fontSize: '12px' }}
                onClick={handleAddApplication}
              >
                <Plus size={12} />添加应用
              </Button>
            </div>
            
            <Card style={{ backgroundColor: '#fafbfc', border: '1px solid #e5e6eb' }}>
              <Form.Item label="管控模式" field="controlMode">
                <RadioGroup value={controlMode} onChange={setControlMode}>
                  <Radio value="blacklist">管控指定应用（黑名单）</Radio>
                  <Radio value="whitelist">允许指定应用（白名单）</Radio>
                </RadioGroup>
              </Form.Item>
              
              {/* 应用列表表格 */}
              <div style={{ marginTop: '16px' }}>
                <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: '13px', fontWeight: 500 }}>应用列表</Text>
                  <Input.Search placeholder="搜索应用名称" style={{ width: 200 }} size="small" />
                </div>
                <Table
                  columns={appColumns}
                  data={mockApplications.slice(0, 7)}
                  size="small"
                  pagination={{
                    pageSize: 10,
                    total: 7,
                    size: 'small',
                    showTotal: true,
                    showJumper: true,
                    sizeCanChange: true
                  }}
                  style={{ backgroundColor: '#fff' }}
                />
              </div>
            </Card>
          </div>

          {/* 4. 终端管控 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                backgroundColor: '#1890ff', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '12px', 
                fontWeight: 'bold',
                marginRight: '8px'
              }}>4</div>
              <Title heading={6} style={{ margin: 0 }}>终端管控</Title>
            </div>
            
            <Card style={{ backgroundColor: '#fafbfc', border: '1px solid #e5e6eb' }}>
              <Form.Item label="终端类型" field="endpointType">
                <RadioGroup value={endpointType} onChange={setEndpointType}>
                  <Radio value="all">
                    <Monitor size={16} style={{ marginRight: '4px' }} />全部终端
                  </Radio>
                  <Radio value="pc">
                    <Monitor size={16} style={{ marginRight: '4px' }} />PC端
                  </Radio>
                  <Radio value="mobile">
                    <Smartphone size={16} style={{ marginRight: '4px' }} />移动端
                  </Radio>
                </RadioGroup>
              </Form.Item>
            </Card>
          </div>

          {/* 5. 管控方式 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                backgroundColor: '#1890ff', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '12px', 
                fontWeight: 'bold',
                marginRight: '8px'
              }}>5</div>
              <Title heading={6} style={{ margin: 0 }}>管控方式</Title>
            </div>
            
            <Card style={{ backgroundColor: '#fafbfc', border: '1px solid #e5e6eb' }}>
              <Form.Item label="处置方式" field="controlMethod">
                <RadioGroup value={controlMethod} onChange={setControlMethod}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <Radio value="block">禁止访问</Radio>
                    <Radio value="reason">强制要求填写申请理由</Radio>
                    <Radio value="approval">需要管理员审批</Radio>
                    <Radio value="audit">仅审计记录</Radio>
                  </div>
                </RadioGroup>
              </Form.Item>
            </Card>
          </div>

          {/* 6. 生效时间 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                backgroundColor: '#1890ff', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '12px', 
                fontWeight: 'bold',
                marginRight: '8px'
              }}>6</div>
              <Title heading={6} style={{ margin: 0 }}>生效时间</Title>
            </div>
            
            <Card style={{ backgroundColor: '#fafbfc', border: '1px solid #e5e6eb' }}>
              <Form.Item label="时间模式" field="timeMode">
                <RadioGroup value={timeMode} onChange={setTimeMode}>
                  <Radio value="allday">
                    <Clock size={16} style={{ marginRight: '4px' }} />全天
                  </Radio>
                  <Radio value="specified">
                    <Clock size={16} style={{ marginRight: '4px' }} />指定时间
                  </Radio>
                </RadioGroup>
              </Form.Item>
              
              {timeMode === 'specified' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
                  <Form.Item label="开始时间" field="startTime">
                    <TimePicker style={{ width: '100%' }} />
                  </Form.Item>
                  <Form.Item label="结束时间" field="endTime">
                    <TimePicker style={{ width: '100%' }} />
                  </Form.Item>
                  <Form.Item label="生效日期" field="effectiveDays" style={{ gridColumn: '1 / -1' }}>
                    <CheckboxGroup
                      options={[
                        { label: '周一', value: '1' },
                        { label: '周二', value: '2' },
                        { label: '周三', value: '3' },
                        { label: '周四', value: '4' },
                        { label: '周五', value: '5' },
                        { label: '周六', value: '6' },
                        { label: '周日', value: '7' }
                      ]}
                    />
                  </Form.Item>
                </div>
              )}
            </Card>
          </div>

          {/* 7. 告警方式 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                backgroundColor: '#1890ff', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '12px', 
                fontWeight: 'bold',
                marginRight: '8px'
              }}>7</div>
              <Title heading={6} style={{ margin: 0 }}>告警方式</Title>
              <Switch 
                size="small" 
                checked={alertEnabled} 
                onChange={setAlertEnabled}
                style={{ marginLeft: 'auto' }}
              />
            </div>
            
            <Card style={{ backgroundColor: '#fafbfc', border: '1px solid #e5e6eb' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <Form.Item label="编辑内容">
                  <Button type="text" style={{ color: '#1890ff', padding: 0, fontSize: '12px' }}>
                    编辑内容
                  </Button>
                </Form.Item>
                <Form.Item label="配置对象">
                  <Button type="text" style={{ color: '#1890ff', padding: 0, fontSize: '12px' }}>
                    配置对象
                  </Button>
                </Form.Item>
              </div>
              <Form.Item label="选择方式" field="alertMethod">
                <Select placeholder="请选择告警方式" style={{ width: '100%' }} disabled={!alertEnabled}>
                  <Option value="popup">客户端弹窗</Option>
                  <Option value="notification">应用内提醒</Option>
                  <Option value="email">邮件通知</Option>
                  <Option value="sms">短信通知</Option>
                </Select>
              </Form.Item>
            </Card>
          </div>
        </Form>
      </div>
      
      {/* 底部操作栏 */}
      <div style={{ 
        position: 'sticky',
        bottom: 0,
        backgroundColor: 'white',
        borderTop: '1px solid #e5e6eb',
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        boxShadow: '0 -2px 8px rgba(0,0,0,0.1)'
      }}>
        <Button onClick={handleCancel} size="large" style={{ minWidth: '100px' }}>
          取消
        </Button>
        <Button type="primary" onClick={handleSave} size="large" style={{ minWidth: '120px' }}>
          保存并应用
        </Button>
      </div>

      {/* 范围选择抽屉 */}
      <Drawer
        title="选择生效范围"
        visible={scopeDrawerVisible}
        onCancel={() => setScopeDrawerVisible(false)}
        width={400}
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button onClick={() => setScopeDrawerVisible(false)}>取消</Button>
            <Button type="primary" onClick={() => {
              // 这里处理选择逻辑
              setScopeDrawerVisible(false)
            }}>
              确定
            </Button>
          </div>
        }
      >
        <Tree
          treeData={mockOrgTree}
          checkable
          defaultExpandedKeys={['company', 'tech', 'product', 'marketing']}
          onCheck={(checkedKeys) => {
            console.log('选中的范围:', checkedKeys)
          }}
        />
      </Drawer>

      {/* 应用选择抽屉 */}
      <Drawer
        title={controlMode === 'blacklist' ? '选择管控应用' : '选择白名单应用'}
        visible={appDrawerVisible}
        onCancel={() => setAppDrawerVisible(false)}
        width={600}
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button onClick={() => setAppDrawerVisible(false)}>取消</Button>
            <Button type="primary" onClick={() => {
              // 这里处理应用选择逻辑
              setAppDrawerVisible(false)
            }}>
              确定
            </Button>
          </div>
        }
      >
        <div style={{ marginBottom: '16px' }}>
          <Input.Search placeholder="搜索应用名称" />
        </div>
        <Table
          columns={[
            {
              title: '应用名称',
              dataIndex: 'name',
              key: 'name'
            },
            {
              title: '分类',
              dataIndex: 'category',
              key: 'category'
            },
            {
              title: '来源',
              dataIndex: 'source',
              key: 'source'
            },
            {
              title: '风险等级',
              dataIndex: 'risk',
              key: 'risk',
              render: (risk: string) => (
                <Tag color={getRiskColor(risk)} size="small">
                  {risk === 'high' ? '高' : risk === 'medium' ? '中' : '低'}
                </Tag>
              )
            }
          ]}
          data={mockApplications}
          rowSelection={{
            type: 'checkbox',
            onChange: (selectedRowKeys, selectedRows) => {
              console.log('选中的应用:', selectedRows)
            }
          }}
          pagination={{
            pageSize: 10,
            total: mockApplications.length,
            size: 'small'
          }}
        />
      </Drawer>
    </div>
  )
}

export default ApplicationPolicyConfig