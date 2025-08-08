import React, { useState } from 'react'
import { Card, Tabs, Table, Button, Input, Modal, Form, Select, Tag, Space, Typography, Steps, Timeline, Grid, Statistic, Progress, Alert, Radio, Checkbox, InputNumber } from '@arco-design/web-react'
import { Plus, Edit, Trash2, Play as IconPlayArrow, Pause, Check, X as IconClose, AlertTriangle as IconExclamationCircle, User, Clock as IconClockCircle, Settings, Bot } from 'lucide-react'
import FilterSection from '../components/FilterSection'

const { Title, Text } = Typography
const { Row, Col } = Grid
const { Option } = Select
const { Step } = Steps
const TabPane = Tabs.TabPane

interface ResponseTask {
  id: string
  title: string
  type: 'manual' | 'auto' | 'hybrid'
  priority: 'urgent' | 'high' | 'medium' | 'low'
  status: 'pending' | 'processing' | 'completed' | 'failed'
  assignee: string
  department: string
  relatedEvent: string
  progress: number
  createTime: string
  deadline: string
  description: string
}

interface WorkOrder {
  id: string
  title: string
  category: string
  priority: 'urgent' | 'high' | 'medium' | 'low'
  status: 'open' | 'assigned' | 'processing' | 'resolved' | 'closed'
  reporter: string
  assignee: string
  createTime: string
  updateTime: string
  description: string
  resolution?: string
}

interface AutoResponse {
  id: string
  name: string
  trigger: string
  conditions: string[]
  actions: string[]
  enabled: boolean
  executionCount: number
  successRate: number
  lastExecution: string
}

const ResponseCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tasks')
  const [modalVisible, setModalVisible] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [detailModalVisible, setDetailModalVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  // Mock data
  const [responseTasks] = useState<ResponseTask[]>([
    {
      id: '1',
      title: '处理身份证信息泄露事件',
      type: 'manual',
      priority: 'urgent',
      status: 'processing',
      assignee: '张安全',
      department: '信息安全部',
      relatedEvent: 'EVT-2024-001',
      progress: 60,
      createTime: '2024-01-20 14:30:25',
      deadline: '2024-01-20 18:00:00',
      description: '检测到包含身份证号的文件通过邮件外发，需要立即调查并采取措施'
    },
    {
      id: '2',
      title: '异常访问行为调查',
      type: 'hybrid',
      priority: 'high',
      status: 'pending',
      assignee: '李调查',
      department: '安全运营部',
      relatedEvent: 'EVT-2024-002',
      progress: 0,
      createTime: '2024-01-20 22:15:10',
      deadline: '2024-01-21 10:00:00',
      description: '用户在非工作时间访问财务数据，需要核实访问原因'
    },
    {
      id: '3',
      title: '权限异常自动处理',
      type: 'auto',
      priority: 'medium',
      status: 'completed',
      assignee: '系统自动',
      department: '自动化',
      relatedEvent: 'EVT-2024-003',
      progress: 100,
      createTime: '2024-01-20 11:20:15',
      deadline: '2024-01-20 12:00:00',
      description: '检测到权限异常，已自动撤销相关权限并通知管理员'
    }
  ])

  const [workOrders] = useState<WorkOrder[]>([
    {
      id: 'WO-001',
      title: '数据访问权限申请',
      category: '权限管理',
      priority: 'medium',
      status: 'processing',
      reporter: '王申请',
      assignee: '李审批',
      createTime: '2024-01-20 09:30:00',
      updateTime: '2024-01-20 14:20:00',
      description: '申请访问客户数据库的查询权限，用于业务分析'
    },
    {
      id: 'WO-002',
      title: '数据泄露事件报告',
      category: '安全事件',
      priority: 'urgent',
      status: 'assigned',
      reporter: '赵发现',
      assignee: '张处理',
      createTime: '2024-01-20 15:45:00',
      updateTime: '2024-01-20 16:00:00',
      description: '发现可能的数据泄露情况，需要紧急调查处理'
    },
    {
      id: 'WO-003',
      title: '系统配置优化建议',
      category: '系统优化',
      priority: 'low',
      status: 'resolved',
      reporter: '孙建议',
      assignee: '周优化',
      createTime: '2024-01-19 10:15:00',
      updateTime: '2024-01-20 11:30:00',
      description: '建议优化DLP系统配置以提高检测准确率',
      resolution: '已根据建议调整相关配置参数，检测准确率提升3%'
    }
  ])

  const [autoResponses] = useState<AutoResponse[]>([
    {
      id: '1',
      name: '高风险数据自动阻断',
      trigger: '检测到严重级别数据泄露',
      conditions: ['风险等级 = 严重', '数据敏感度 = 高'],
      actions: ['立即阻断传输', '发送告警通知', '记录详细日志'],
      enabled: true,
      executionCount: 45,
      successRate: 98.5,
      lastExecution: '2024-01-20 14:30:25'
    },
    {
      id: '2',
      name: '异常时间访问处理',
      trigger: '非工作时间数据访问',
      conditions: ['时间 NOT IN 工作时间', '数据敏感度 >= 中'],
      actions: ['发送告警邮件', '记录访问日志', '通知管理员'],
      enabled: true,
      executionCount: 23,
      successRate: 95.2,
      lastExecution: '2024-01-20 22:15:10'
    },
    {
      id: '3',
      name: '权限异常自动撤销',
      trigger: '检测到权限滥用',
      conditions: ['权限使用异常', '访问频率超阈值'],
      actions: ['暂停用户权限', '发送通知', '创建调查任务'],
      enabled: false,
      executionCount: 8,
      successRate: 87.5,
      lastExecution: '2024-01-19 16:45:33'
    }
  ])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'red'
      case 'high': return 'orange'
      case 'medium': return 'gold'
      case 'low': return 'green'
      default: return 'blue'
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'urgent': return '紧急'
      case 'high': return '高'
      case 'medium': return '中'
      case 'low': return '低'
      default: return '未知'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'orange'
      case 'processing': return 'blue'
      case 'completed': return 'green'
      case 'failed': return 'red'
      case 'open': return 'orange'
      case 'assigned': return 'blue'
      case 'resolved': return 'green'
      case 'closed': return 'gray'
      default: return 'blue'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return '待处理'
      case 'processing': return '处理中'
      case 'completed': return '已完成'
      case 'failed': return '失败'
      case 'open': return '已创建'
      case 'assigned': return '已分配'
      case 'resolved': return '已解决'
      case 'closed': return '已关闭'
      default: return '未知'
    }
  }

  const getTypeText = (type: string) => {
    switch (type) {
      case 'manual': return '手动处理'
      case 'auto': return '自动处理'
      case 'hybrid': return '混合处理'
      default: return '未知'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'manual': return 'blue'
      case 'auto': return 'green'
      case 'hybrid': return 'purple'
      default: return 'gray'
    }
  }

  const handleAdd = () => {
    setEditingItem(null)
    setModalVisible(true)
  }

  const handleEdit = (item: any) => {
    setEditingItem(item)
    setModalVisible(true)
  }

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除吗？',
      onOk: () => {
        console.log('删除项目:', id)
      }
    })
  }

  const handleViewDetail = (item: any) => {
    setSelectedItem(item)
    setDetailModalVisible(true)
  }

  const handleToggleAutoResponse = (id: string, enabled: boolean) => {
    console.log('切换自动响应状态:', id, enabled)
  }

  // 响应任务表格列
  const taskColumns = [
    {
      title: '任务标题',
      dataIndex: 'title',
      key: 'title',
      width: 200
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type: string) => (
        <Tag color={getTypeColor(type)}>{getTypeText(type)}</Tag>
      )
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority: string) => (
        <Tag color={getPriorityColor(priority)}>{getPriorityText(priority)}</Tag>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
      )
    },
    {
      title: '负责人',
      dataIndex: 'assignee',
      key: 'assignee',
      width: 100
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      width: 120,
      render: (progress: number) => (
        <Progress percent={progress} size="small" />
      )
    },
    {
      title: '截止时间',
      dataIndex: 'deadline',
      key: 'deadline',
      width: 150
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: any, record: ResponseTask) => (
        <Space>
          <Button type="text" size="small" onClick={() => handleViewDetail(record)}>
            详情
          </Button>
          <Button type="text" size="small" onClick={() => handleEdit(record)}>
            <Edit size={16} />编辑
          </Button>
        </Space>
      )
    }
  ]

  // 工单表格列
  const orderColumns = [
    {
      title: '工单号',
      dataIndex: 'id',
      key: 'id',
      width: 100
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      width: 200
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      width: 100
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority: string) => (
        <Tag color={getPriorityColor(priority)}>{getPriorityText(priority)}</Tag>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
      )
    },
    {
      title: '报告人',
      dataIndex: 'reporter',
      key: 'reporter',
      width: 100
    },
    {
      title: '处理人',
      dataIndex: 'assignee',
      key: 'assignee',
      width: 100
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 150
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: any, record: WorkOrder) => (
        <Space>
          <Button type="text" size="small" onClick={() => handleViewDetail(record)}>
            详情
          </Button>
          <Button type="text" size="small" onClick={() => handleEdit(record)}>
            <Edit size={16} />编辑
          </Button>
        </Space>
      )
    }
  ]

  // 自动响应表格列
  const autoResponseColumns = [
    {
      title: '响应名称',
      dataIndex: 'name',
      key: 'name',
      width: 180
    },
    {
      title: '触发条件',
      dataIndex: 'trigger',
      key: 'trigger',
      width: 150
    },
    {
      title: '执行次数',
      dataIndex: 'executionCount',
      key: 'executionCount',
      width: 100
    },
    {
      title: '成功率',
      dataIndex: 'successRate',
      key: 'successRate',
      width: 100,
      render: (rate: number) => `${rate}%`
    },
    {
      title: '最后执行',
      dataIndex: 'lastExecution',
      key: 'lastExecution',
      width: 150
    },
    {
      title: '状态',
      dataIndex: 'enabled',
      key: 'enabled',
      width: 80,
      render: (enabled: boolean, record: AutoResponse) => (
        <Button
          type="text"
          size="small"
          onClick={() => handleToggleAutoResponse(record.id, !enabled)}
        >
          {enabled ? <Pause size={16} /> : <IconPlayArrow size={16} />}
          {enabled ? '暂停' : '启用'}
        </Button>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_: any, record: AutoResponse) => (
        <Space>
          <Button type="text" size="small" onClick={() => handleEdit(record)}>
            <Edit size={16} />编辑
          </Button>
          <Button type="text" status="danger" size="small" onClick={() => handleDelete(record.id)}>
            <Trash2 size={16} />删除
          </Button>
        </Space>
      )
    }
  ]

  // 计算统计数据
  const totalTasks = responseTasks.length
  const urgentTasks = responseTasks.filter(t => t.priority === 'urgent').length
  const processingTasks = responseTasks.filter(t => t.status === 'processing').length
  const completedTasks = responseTasks.filter(t => t.status === 'completed').length

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title heading={4}>响应中心</Title>
        <Text type='secondary'>统一管理安全事件响应、工单处理和自动化响应，提高安全运营效率</Text>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总任务数"
              value={totalTasks}
              prefix={<IconExclamationCircle size={16} />}
              style={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
                title="紧急任务"
                value={urgentTasks}
                prefix={<IconExclamationCircle />}
                style={{ color: '#f5222d' }}
              />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
                title="处理中"
                value={processingTasks}
                prefix={<IconClockCircle size={16} />}
                style={{ color: '#fa8c16' }}
              />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
                title="已完成"
                value={completedTasks}
                prefix={<Check size={16} />}
                style={{ color: '#52c41a' }}
              />
          </Card>
        </Col>
      </Row>

      <Tabs activeTab={activeTab} onChange={setActiveTab}>
        <TabPane key="tasks" title="响应任务">
          <Card>
            <FilterSection
              filters={[
                {
                  type: 'search',
                  label: '搜索任务',
                  placeholder: '搜索任务',
                  width: 300
                },
                {
                  type: 'select',
                  label: '优先级',
                  placeholder: '优先级',
                  width: 120,
                  options: [
                    { value: 'all', label: '全部优先级' },
                    { value: 'urgent', label: '紧急' },
                    { value: 'high', label: '高' },
                    { value: 'medium', label: '中' },
                    { value: 'low', label: '低' }
                  ]
                },
                {
                  type: 'select',
                  label: '状态',
                  placeholder: '状态',
                  width: 120,
                  options: [
                    { value: 'all', label: '全部状态' },
                    { value: 'pending', label: '待处理' },
                    { value: 'processing', label: '处理中' },
                    { value: 'completed', label: '已完成' }
                  ]
                }
              ]}
              actions={
                <Button type="primary" onClick={handleAdd}>
                  <Plus size={16} />创建任务
                </Button>
              }
            />
            <Table
              columns={taskColumns}
              data={responseTasks}
              pagination={{
                pageSize: 10,
                total: responseTasks.length,
                showTotal: true
              }}
            />
          </Card>
        </TabPane>

        <TabPane key="orders" title="工单管理">
          <Card>
            <FilterSection
              filters={[
                {
                  type: 'search',
                  label: '搜索工单',
                  placeholder: '搜索工单',
                  width: 300
                },
                {
                  type: 'select',
                  label: '分类',
                  placeholder: '分类',
                  width: 120,
                  options: [
                    { value: 'all', label: '全部分类' },
                    { value: 'permission', label: '权限管理' },
                    { value: 'security', label: '安全事件' },
                    { value: 'optimization', label: '系统优化' }
                  ]
                },
                {
                  type: 'select',
                  label: '状态',
                  placeholder: '状态',
                  width: 120,
                  options: [
                    { value: 'all', label: '全部状态' },
                    { value: 'open', label: '已创建' },
                    { value: 'assigned', label: '已分配' },
                    { value: 'processing', label: '处理中' },
                    { value: 'resolved', label: '已解决' }
                   ]
                 }
               ]}
               actions={
                 <Button type="primary" onClick={handleAdd}>
                   <Plus size={16} />创建工单
                 </Button>
               }
             />
            <Table
              columns={orderColumns}
              data={workOrders}
              pagination={{
                pageSize: 10,
                total: workOrders.length,
                showTotal: true
              }}
            />
          </Card>
        </TabPane>

        <TabPane key="automation" title="自动响应">
          <Card>
            <FilterSection
              filters={[
                {
                  type: 'search',
                  label: '搜索自动响应',
                  placeholder: '搜索自动响应',
                  width: 300
                },
                {
                  type: 'select',
                  label: '状态',
                  placeholder: '状态',
                  width: 120,
                  options: [
                    { value: 'all', label: '全部状态' },
                    { value: 'enabled', label: '已启用' },
                    { value: 'disabled', label: '已禁用' }
                  ]
                }
              ]}
              actions={
                <Space>
                  <Button>
                    <Settings size={16} />批量管理
          </Button>
          <Button type="primary" onClick={handleAdd}>
            <Plus size={16} />新建自动响应
                  </Button>
                </Space>
              }
            />
            <Table
              columns={autoResponseColumns}
              data={autoResponses}
              pagination={{
                pageSize: 10,
                total: autoResponses.length,
                showTotal: true
              }}
            />
          </Card>
        </TabPane>
      </Tabs>

      {/* 编辑/新建弹窗 */}
      <Modal
        title={editingItem ? '编辑' : '新建'}
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        style={{ width: 600 }}
        onOk={() => {
          setModalVisible(false)
        }}
      >
        <Form layout="vertical">
          {activeTab === 'tasks' && (
            <>
              <Form.Item label="任务标题" required>
                <Input placeholder="请输入任务标题" />
              </Form.Item>
              <Form.Item label="任务类型" required>
                <Radio.Group>
                  <Radio value="manual">手动处理</Radio>
                  <Radio value="auto">自动处理</Radio>
                  <Radio value="hybrid">混合处理</Radio>
                </Radio.Group>
              </Form.Item>
              <Form.Item label="优先级" required>
                <Select placeholder="请选择优先级">
                  <Option value="urgent">紧急</Option>
                  <Option value="high">高</Option>
                  <Option value="medium">中</Option>
                  <Option value="low">低</Option>
                </Select>
              </Form.Item>
              <Form.Item label="负责人" required>
                <Select placeholder="请选择负责人">
                  <Option value="zhang">张安全</Option>
                  <Option value="li">李调查</Option>
                  <Option value="wang">王处理</Option>
                </Select>
              </Form.Item>
              <Form.Item label="截止时间" required>
                <Input type="datetime-local" />
              </Form.Item>
              <Form.Item label="任务描述" required>
                <Input.TextArea placeholder="请输入任务描述" rows={3} />
              </Form.Item>
            </>
          )}
          {activeTab === 'orders' && (
            <>
              <Form.Item label="工单标题" required>
                <Input placeholder="请输入工单标题" />
              </Form.Item>
              <Form.Item label="工单分类" required>
                <Select placeholder="请选择分类">
                  <Option value="permission">权限管理</Option>
                  <Option value="security">安全事件</Option>
                  <Option value="optimization">系统优化</Option>
                  <Option value="other">其他</Option>
                </Select>
              </Form.Item>
              <Form.Item label="优先级" required>
                <Select placeholder="请选择优先级">
                  <Option value="urgent">紧急</Option>
                  <Option value="high">高</Option>
                  <Option value="medium">中</Option>
                  <Option value="low">低</Option>
                </Select>
              </Form.Item>
              <Form.Item label="处理人">
                <Select placeholder="请选择处理人">
                  <Option value="zhang">张处理</Option>
                  <Option value="li">李审批</Option>
                  <Option value="wang">王解决</Option>
                </Select>
              </Form.Item>
              <Form.Item label="问题描述" required>
                <Input.TextArea placeholder="请详细描述问题" rows={4} />
              </Form.Item>
            </>
          )}
          {activeTab === 'automation' && (
            <>
              <Form.Item label="响应名称" required>
                <Input placeholder="请输入响应名称" />
              </Form.Item>
              <Form.Item label="触发条件" required>
                <Input placeholder="请输入触发条件" />
              </Form.Item>
              <Form.Item label="条件表达式" required>
                <Input.TextArea placeholder="请输入条件表达式" rows={2} />
              </Form.Item>
              <Form.Item label="执行动作" required>
                <Checkbox.Group>
                  <Checkbox value="block">阻断操作</Checkbox>
                  <Checkbox value="alert">发送告警</Checkbox>
                  <Checkbox value="log">记录日志</Checkbox>
                  <Checkbox value="notify">通知管理员</Checkbox>
                  <Checkbox value="quarantine">隔离文件</Checkbox>
                </Checkbox.Group>
              </Form.Item>
              <Form.Item label="执行延迟（秒）">
                <InputNumber placeholder="0" min={0} max={3600} />
              </Form.Item>
            </>
          )}
        </Form>
      </Modal>

      {/* 详情弹窗 */}
      <Modal
        title="详情信息"
        visible={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            关闭
          </Button>
        ]}
        style={{ width: 700 }}
      >
        {selectedItem && activeTab === 'tasks' && (
          <div>
            <Alert
              type={selectedItem.priority === 'urgent' ? 'error' : 'info'}
              title={`${getPriorityText(selectedItem.priority)}优先级任务`}
              content={selectedItem.title}
              style={{ marginBottom: 16 }}
            />
            <Steps current={selectedItem.status === 'pending' ? 0 : selectedItem.status === 'processing' ? 1 : 2}>
              <Step title="任务创建" description="任务已创建" />
              <Step title="处理中" description="正在处理任务" />
              <Step title="已完成" description="任务处理完成" />
            </Steps>
            <div style={{ marginTop: 16 }}>
              <Text bold>任务描述：</Text>
              <div style={{ marginTop: 8 }}>{selectedItem.description}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ResponseCenter