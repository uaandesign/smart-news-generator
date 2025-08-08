import React, { useState, useMemo } from 'react'
import {
  Table,
  Tabs,
  Button,
  Input,
  Select,
  DatePicker,
  Space,
  Tag,
  Checkbox,
  Modal,
  Tooltip,
  Card,
  Typography,
  Divider,
  Badge,
  Form,
  Upload,
  Radio
} from '@arco-design/web-react'
import {
  IconSearch,
  IconDownload,
  IconEye,
  IconMore,
  IconFilter,
  IconRefresh,
  IconFile,
  IconUser,
  IconDesktop,
  IconWifi,
  IconCalendar,
  IconSettings,
  IconRobot,
  IconUpload
} from '@arco-design/web-react/icon'
import { FileText, Download, Eye, MoreHorizontal, Shield, AlertTriangle, CheckCircle, XCircle, Usb } from 'lucide-react'
import { Chart as ChartJS, ArcElement, Tooltip as ChartTooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import './EventCenter.css'

// 注册Chart.js组件
ChartJS.register(ArcElement, ChartTooltip, Legend)

const { TabPane } = Tabs
const { Option } = Select
const { RangePicker } = DatePicker
const { Text } = Typography
const FormItem = Form.Item
const RadioGroup = Radio.Group

// 模拟数据
const mockFileControlEvents = [
  {
    id: 'EVT-2024-001',
    user: '张三',
    time: '2024-01-15 14:30:25',
    controlAction: '文件外发',
    disposalAction: '审计',
    outboundFile: {
      name: '财务报表.xlsx',
      size: '2.5MB',
      type: 'excel'
    },
    sensitiveData: '身份证号码',
    hitPolicy: '财务数据保护策略',
    outboundCategory: '邮件',
    outboundMethod: 'Outlook',
    outboundDevice: 'WIN-PC-001',
    operatingSystem: 'Windows 11',
    status: 'processed'
  },
  {
    id: 'EVT-2024-002',
    user: '李四',
    time: '2024-01-15 13:45:12',
    controlAction: '剪贴板复制',
    disposalAction: '放行',
    outboundFile: {
      name: '客户信息.docx',
      size: '1.2MB',
      type: 'word'
    },
    sensitiveData: '手机号码',
    hitPolicy: '客户信息保护策略',
    outboundCategory: '桌面应用',
    outboundMethod: 'WeChat',
    outboundDevice: 'MAC-001',
    operatingSystem: 'macOS 14.0',
    status: 'pending'
  },
  {
    id: 'EVT-2024-003',
    user: '王五',
    time: '2024-01-15 12:20:08',
    controlAction: '文件下载',
    disposalAction: '审计',
    outboundFile: {
      name: '合同模板.pdf',
      size: '856KB',
      type: 'pdf'
    },
    sensitiveData: '银行账号',
    hitPolicy: '合同信息保护策略',
    outboundCategory: '网站',
    outboundMethod: 'Chrome浏览器',
    outboundDevice: 'WIN-PC-002',
    operatingSystem: 'Windows 10',
    status: 'blocked'
  },
  {
    id: 'EVT-2024-004',
    user: '赵六',
    time: '2024-01-15 11:15:33',
    controlAction: '文件上传',
    disposalAction: '放行',
    outboundFile: {
      name: '项目计划.pptx',
      size: '4.8MB',
      type: 'powerpoint'
    },
    sensitiveData: '项目代号',
    hitPolicy: '项目信息保护策略',
    outboundCategory: '外设',
    outboundMethod: 'USB存储设备',
    outboundDevice: 'WIN-PC-003',
    operatingSystem: 'Windows 11',
    status: 'processed'
  },
  {
    id: 'EVT-2024-005',
    user: '孙七',
    time: '2024-01-15 10:30:45',
    controlAction: '剪贴板粘贴',
    disposalAction: '审计',
    outboundFile: {
      name: '员工名单.xlsx',
      size: '1.8MB',
      type: 'excel'
    },
    sensitiveData: '员工工号',
    hitPolicy: '人事信息保护策略',
    outboundCategory: '邮件',
    outboundMethod: 'Gmail',
    outboundDevice: 'MAC-002',
    operatingSystem: 'macOS 13.0',
    status: 'pending'
  }
]

const EventCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState('file-control')
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [filters, setFilters] = useState({
    controlAction: '',
    disposalAction: '',
    sensitiveData: '',
    hitPolicy: '',
    timeRange: null as any
  })
  const [detailModalVisible, setDetailModalVisible] = useState(false)
  const [aiAnalysisModalVisible, setAiAnalysisModalVisible] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)


  // 饼图数据配置
  const pieChartData = {
    labels: ['非企业数据', '企业数据', '无法判断'],
    datasets: [
      {
        data: [45, 35, 20],
        backgroundColor: [
          '#10B981', // green-500
          '#F59E0B', // yellow-500
          '#6B7280'  // gray-500
        ],
        borderColor: [
          '#059669', // green-600
          '#D97706', // yellow-600
          '#4B5563'  // gray-600
        ],
        borderWidth: 2,
      },
    ],
  }

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // 隐藏默认图例，使用自定义图例
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return `${context.label}: ${context.parsed}%`
          }
        }
      }
    },
  }

  // 筛选后的数据
  const filteredData = useMemo(() => {
    return mockFileControlEvents.filter(item => {
      if (filters.controlAction && item.controlAction !== filters.controlAction) return false
      if (filters.disposalAction && item.disposalAction !== filters.disposalAction) return false
      if (filters.sensitiveData && !item.sensitiveData.includes(filters.sensitiveData)) return false
      if (filters.hitPolicy && !item.hitPolicy.includes(filters.hitPolicy)) return false
      // 时间范围筛选逻辑可以在这里添加
      return true
    })
  }, [filters])

  // 表格列定义
  const columns = [
    {
      title: '外发用户',
      dataIndex: 'user',
      key: 'user',
      width: 80,
      render: (user: string) => (
        <div className="user-info">
          <IconUser className="w-4 h-4 text-gray-500" />
          <span className="user-name">{user}</span>
        </div>
      )
    },
    {
      title: '外发时间',
      dataIndex: 'time',
      key: 'time',
      width: 130,
      sorter: (a: any, b: any) => new Date(a.time).getTime() - new Date(b.time).getTime(),
      render: (time: string) => (
        <div className="time-info">
          <IconCalendar className="w-4 h-4 text-gray-500" />
          <span className="time-text">{time}</span>
        </div>
      )
    },
    {
      title: '管控动作',
      dataIndex: 'controlAction',
      key: 'controlAction',
      width: 90,
      filters: [
        { text: '文件外发', value: '文件外发' },
        { text: '文件下载', value: '文件下载' },
        { text: '文件上传', value: '文件上传' },
        { text: '剪贴板复制', value: '剪贴板复制' },
        { text: '剪贴板粘贴', value: '剪贴板粘贴' }
      ],
      onFilter: (value: any, record: any) => record.controlAction === value,
      render: (action: string) => {
        const colorMap: Record<string, string> = {
          '文件外发': 'blue',
          '文件下载': 'green',
          '文件上传': 'orange',
          '剪贴板复制': 'purple',
          '剪贴板粘贴': 'cyan'
        }
        return <Tag color={colorMap[action] || 'gray'}>{action}</Tag>
      }
    },
    {
      title: '处置动作',
      dataIndex: 'disposalAction',
      key: 'disposalAction',
      width: 80,
      filters: [
        { text: '放行', value: '放行' },
        { text: '审计', value: '审计' }
      ],
      onFilter: (value: any, record: any) => record.disposalAction === value,
      render: (action: string) => (
        <Tag color={action === '放行' ? 'green' : 'orange'} className="inline-flex items-center">
          {action === '放行' ? <CheckCircle className="w-3 h-3 mr-1" /> : <Shield className="w-3 h-3 mr-1" />}
          <span>{action}</span>
        </Tag>
      )
    },
    {
      title: '外发文件',
      dataIndex: 'outboundFile',
      key: 'outboundFile',
      width: 160,
      render: (file: any) => (
        <div className="file-info">
          <FileText className="w-4 h-4 text-blue-500" />
          <div className="file-details">
            <div className="file-name" title={file.name}>{file.name}</div>
            <div className="file-size">{file.size}</div>
          </div>
          <div className="file-actions">
            <Tooltip content="预览">
              <Button
                type="text"
                size="mini"
                icon={<Eye className="w-3 h-3" />}
                onClick={() => console.log('预览文件', file.name)}
              />
            </Tooltip>
            <Tooltip content="下载">
              <Button
                type="text"
                size="mini"
                icon={<Download className="w-3 h-3" />}
                onClick={() => console.log('下载文件', file.name)}
              />
            </Tooltip>
          </div>
        </div>
      )
    },
    {
      title: '敏感数据',
      dataIndex: 'sensitiveData',
      key: 'sensitiveData',
      width: 90,
      render: (data: string) => (
        <Tag color="red" className="inline-flex items-center">
          <AlertTriangle className="w-3 h-3 mr-1" />
          <span>{data}</span>
        </Tag>
      )
    },
    {
      title: '命中策略',
      dataIndex: 'hitPolicy',
      key: 'hitPolicy',
      width: 120,
      render: (policy: string) => (
        <div className="policy-info">
          <Shield className="w-4 h-4 text-green-500" />
          <span className="policy-text" title={policy}>{policy}</span>
        </div>
      )
    },
    {
      title: '外发类别',
      dataIndex: 'outboundCategory',
      key: 'outboundCategory',
      width: 80,
      filters: [
        { text: '邮件', value: '邮件' },
        { text: '外设', value: '外设' },
        { text: '桌面应用', value: '桌面应用' },
        { text: '网站', value: '网站' }
      ],
      onFilter: (value: any, record: any) => record.outboundCategory === value,
      render: (category: string) => {
        const iconMap: Record<string, React.ReactNode> = {
          '邮件': <IconFile className="w-3 h-3" />,
          '外设': <Usb className="w-3 h-3" />,
          '桌面应用': <IconDesktop className="w-3 h-3" />,
          '网站': <IconWifi className="w-3 h-3" />
        }
        return (
          <Tag className="inline-flex items-center">
            {iconMap[category]}
            <span className="ml-1">{category}</span>
          </Tag>
        )
      }
    },
    {
      title: '外发方式',
      dataIndex: 'outboundMethod',
      key: 'outboundMethod',
      width: 100,
      render: (method: string) => (
        <span className="text-sm font-medium" title={method}>{method}</span>
      )
    },
    {
      title: '外发设备',
      dataIndex: 'outboundDevice',
      key: 'outboundDevice',
      width: 100,
      render: (device: string) => (
        <div className="device-info">
          <IconDesktop className="w-4 h-4 text-gray-500" />
          <span className="device-text">{device}</span>
        </div>
      )
    },
    {
      title: '操作系统',
      dataIndex: 'operatingSystem',
      key: 'operatingSystem',
      width: 90,
      render: (os: string) => (
        <Tag color={os.includes('Windows') ? 'blue' : 'gray'}>{os}</Tag>
      )
    },
    {
      title: '事件ID',
      dataIndex: 'id',
      key: 'id',
      width: 100,
      render: (id: string) => (
        <span className="event-id">{id}</span>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 80,
      fixed: 'right' as const,
      render: (_: any, record: any) => (
        <div className="action-buttons">
          <Tooltip content="查看详情">
            <Button
              type="text"
              size="small"
              icon={<Eye className="w-4 h-4" />}
              onClick={() => {
                setSelectedEvent(record)
                setDetailModalVisible(true)
              }}
            />
          </Tooltip>
          <Tooltip content="AI分析">
            <Button
              type="text"
              size="small"
              icon={<IconRobot />}
              onClick={() => {
                setSelectedEvent(record)
                setAiAnalysisModalVisible(true)
              }}
            />
          </Tooltip>
        </div>
      )
    }
  ]

  // 批量导出
  const handleBatchExport = () => {
    if (selectedRowKeys.length === 0) {
      Modal.warning({
        title: '提示',
        content: '请先选择要导出的事件记录'
      })
      return
    }
    console.log('批量导出事件:', selectedRowKeys)
    Modal.success({
      title: '导出成功',
      content: `已成功导出 ${selectedRowKeys.length} 条事件记录`
    })
  }

  // 重置筛选
  const handleResetFilters = () => {
    setFilters({
      controlAction: '',
      disposalAction: '',
      sensitiveData: '',
      hitPolicy: '',
      timeRange: null
    })
  }



  return (
    <div className="p-5 bg-gray-50 min-h-screen event-center">
      <div className="max-w-full mx-auto">
        {/* 页面标题 */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">事件中心</h1>
          <p className="text-gray-600">监控和管理数据外发事件，确保数据安全合规</p>
        </div>

        {/* 主要内容区域 - Tabs在最顶部 */}
        <Card className="shadow-sm p-3">
          <Tabs
            activeTab={activeTab}
            onChange={setActiveTab}
            type="card"
            className="mb-0"
          >
            <TabPane key="file-control" title={
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>文件管控事件</span>
                <Badge count={mockFileControlEvents.length} />
              </div>
            }>
              {/* 顶部操作区域 - 外发时间筛选 */}
              <div className="mb-4 p-4 bg-white rounded-lg shadow-sm">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div>
                      <Text className="block mb-2 text-sm font-medium">外发时间</Text>
                      <RangePicker
                        value={filters.timeRange}
                        onChange={(value) => setFilters(prev => ({ ...prev, timeRange: value }))}
                        className="w-64"
                        placeholder={['开始日期', '结束日期']}
                      />
                    </div>
                  </div>
                </div>
              </div>



              {/* 筛选区域 */}
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <Text className="block mb-1 text-xs font-medium text-gray-600">管控动作</Text>
                    <Select
                      placeholder="选择管控动作"
                      value={filters.controlAction}
                      onChange={(value) => setFilters(prev => ({ ...prev, controlAction: value }))}
                      allowClear
                      className="w-full"
                      size="small"
                    >
                      <Option value="文件外发">文件外发</Option>
                      <Option value="文件下载">文件下载</Option>
                      <Option value="文件上传">文件上传</Option>
                      <Option value="剪贴板复制">剪贴板复制</Option>
                      <Option value="剪贴板粘贴">剪贴板粘贴</Option>
                    </Select>
                  </div>
                  <div>
                    <Text className="block mb-1 text-xs font-medium text-gray-600">处置动作</Text>
                    <Select
                      placeholder="选择处置动作"
                      value={filters.disposalAction}
                      onChange={(value) => setFilters(prev => ({ ...prev, disposalAction: value }))}
                      allowClear
                      className="w-full"
                      size="small"
                    >
                      <Option value="放行">放行</Option>
                      <Option value="审计">审计</Option>
                    </Select>
                  </div>
                  <div>
                    <Text className="block mb-1 text-xs font-medium text-gray-600">命中敏感数据</Text>
                    <Input
                      placeholder="搜索敏感数据"
                      value={filters.sensitiveData}
                      onChange={(value) => setFilters(prev => ({ ...prev, sensitiveData: value }))}
                      allowClear
                      size="small"
                    />
                  </div>
                  <div>
                    <Text className="block mb-1 text-xs font-medium text-gray-600">命中策略</Text>
                    <Input
                      placeholder="搜索策略名称"
                      value={filters.hitPolicy}
                      onChange={(value) => setFilters(prev => ({ ...prev, hitPolicy: value }))}
                      allowClear
                      size="small"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-3 gap-2">
                  <Button
                    icon={<IconRefresh />}
                    onClick={handleResetFilters}
                    size="small"
                  >
                    重置
                  </Button>
                  <Button
                    type="primary"
                    icon={<IconFilter />}
                    size="small"
                  >
                    应用筛选
                  </Button>
                </div>
              </div>

              {/* 操作栏 */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <Text className="text-xs text-gray-600">
                    共 {filteredData.length} 条记录
                    {selectedRowKeys.length > 0 && (
                      <span className="ml-2 text-blue-600">
                        已选择 {selectedRowKeys.length} 条
                      </span>
                    )}
                  </Text>
                </div>
                <div className="flex gap-2">
                  <Button
                    icon={<IconDownload />}
                    onClick={handleBatchExport}
                    disabled={selectedRowKeys.length === 0}
                    size="small"
                  >
                    批量导出
                  </Button>
                  <Button
                    icon={<IconRefresh />}
                    onClick={() => console.log('刷新数据')}
                    size="small"
                  >
                    刷新
                  </Button>
                </div>
              </div>

              {/* 事件列表表格 */}
              <div className="bg-white rounded-lg border">
                <Table
                  columns={columns}
                  data={filteredData}
                  rowKey="id"
                  scroll={{ x: 1200 }}
                  pagination={{
                    pageSize: 15,
                    showTotal: (total: number, range: [number, number]) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
                    showJumper: true
                  }}
                  rowSelection={{
                    selectedRowKeys,
                    onChange: (selectedRowKeys: (string | number)[]) => {
                      setSelectedRowKeys(selectedRowKeys as string[]);
                    },
                    checkboxProps: (record) => ({
                      disabled: false
                    })
                  }}
                  size="small"
                  border={false}
                  className="event-table"
                />
              </div>
            </TabPane>

            <TabPane key="channel-block" title={
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>通道阻断事件</span>
                <Badge count={0} />
              </div>
            }>
              <div className="text-center py-12">
                <Shield className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">通道阻断事件</h3>
                <p className="text-gray-500">暂无通道阻断事件记录</p>
              </div>
            </TabPane>

            <TabPane key="device-control" title={
              <div className="flex items-center gap-2">
                <Usb className="w-4 h-4" />
                <span>外设管控事件</span>
                <Badge count={0} />
              </div>
            }>
              <div className="text-center py-12">
                <Usb className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">外设管控事件</h3>
                <p className="text-gray-500">暂无外设管控事件记录</p>
              </div>
            </TabPane>
          </Tabs>
        </Card>

        {/* 事件详情弹窗 */}
        <Modal
          title="事件详情"
          visible={detailModalVisible}
          onCancel={() => setDetailModalVisible(false)}
          footer={[
            <Button key="close" onClick={() => setDetailModalVisible(false)}>
              关闭
            </Button>
          ]}
          style={{ width: 800 }}
        >
          {selectedEvent && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">事件ID</Text>
                  <Text className="font-mono">{selectedEvent.id}</Text>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">外发用户</Text>
                  <Text>{selectedEvent.user}</Text>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">外发时间</Text>
                  <Text>{selectedEvent.time}</Text>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">管控动作</Text>
                  <Tag color="blue">{selectedEvent.controlAction}</Tag>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">处置动作</Text>
                  <Tag color={selectedEvent.disposalAction === '放行' ? 'green' : 'orange'}>
                    {selectedEvent.disposalAction}
                  </Tag>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">外发文件</Text>
                  <Text>{selectedEvent.outboundFile.name}</Text>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">命中敏感数据</Text>
                  <Tag color="red">{selectedEvent.sensitiveData}</Tag>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">命中策略</Text>
                  <Text>{selectedEvent.hitPolicy}</Text>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">外发类别</Text>
                  <Tag>{selectedEvent.outboundCategory}</Tag>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">外发方式</Text>
                  <Text>{selectedEvent.outboundMethod}</Text>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">外发设备</Text>
                  <Text>{selectedEvent.outboundDevice}</Text>
                </div>
                <div>
                  <Text className="block text-sm font-medium text-gray-700 mb-1">操作系统</Text>
                  <Text>{selectedEvent.operatingSystem}</Text>
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* AI分析弹窗 */}
        <Modal
          title="AI智能分析"
          visible={aiAnalysisModalVisible}
          onCancel={() => setAiAnalysisModalVisible(false)}
          footer={[
            <Button key="close" onClick={() => setAiAnalysisModalVisible(false)}>
              关闭
            </Button>
          ]}
          style={{ width: 600 }}
        >
          {selectedEvent && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <IconRobot className="w-5 h-5 text-blue-600" />
                  <Text className="font-medium text-blue-900">AI风险评估</Text>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">风险等级：</span>
                    <Tag color="orange">中等风险</Tag>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">置信度：</span>
                    <span className="text-sm font-medium">85%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg">
                <Text className="block font-medium text-yellow-900 mb-2">分析结果</Text>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• 检测到敏感数据外发行为</li>
                  <li>• 用户历史行为正常，无异常模式</li>
                  <li>• 建议加强对该类型文件的监控</li>
                  <li>• 推荐设置更严格的审批流程</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <Text className="block font-medium text-green-900 mb-2">处置建议</Text>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• 继续监控该用户的后续行为</li>
                  <li>• 对相关策略进行优化调整</li>
                  <li>• 加强员工数据安全培训</li>
                </ul>
              </div>
            </div>
          )}
        </Modal>


      </div>
    </div>
  )
}

export default EventCenter