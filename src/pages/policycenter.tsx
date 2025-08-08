import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Shield,
  Upload,
  HardDrive,
  Tag,
  Settings,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  Copy,
  Database,
  Ban,
  FileImage,
  Usb
} from 'lucide-react'
import { Table, Switch, Dropdown, Menu, Progress, Card } from '@arco-design/web-react'
import ReactECharts from 'echarts-for-react'

interface Policy {
  id: string
  name: string
  type: 'outbound' | 'storage' | 'labeling' | 'general' | 'channel_block' | 'watermark' | 'peripheral'
  status: 'active' | 'inactive' | 'draft'
  priority: 'low' | 'medium' | 'high'
  description: string
  rules: number
  lastModified: string
  coverage: number
  enabled?: boolean
  priorityNum?: number
  effectiveObjects?: string
  excludeObjects?: string
  actualDevices?: number
  totalDevices?: number
  hits?: number
}

const PolicyCenter: React.FC = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'outbound' | 'storage' | 'labeling' | 'general' | 'channel_block' | 'watermark' | 'peripheral'>('outbound')

  const handleCreatePolicy = () => {
    navigate('/policy/create')
  }

  // Mock数据
  const policies: Policy[] = [
    {
      id: '1',
      name: '敏感文件外发限制',
      type: 'outbound',
      status: 'active',
      priority: 'high',
      description: '限制包含敏感信息的文件通过邮件、即时通讯等方式外发',
      rules: 15,
      lastModified: '2024-01-10',
      coverage: 85,
      enabled: true,
      priorityNum: 1,
      effectiveObjects: '全部用户',
      excludeObjects: '管理员组',
      actualDevices: 145,
      totalDevices: 156,
      hits: 2340
    },
    {
      id: '2',
      name: '机密文档管控',
      type: 'outbound',
      status: 'active',
      priority: 'high',
      description: '对标记为机密的文档进行严格的外发管控',
      rules: 12,
      lastModified: '2024-01-12',
      coverage: 92,
      enabled: true,
      priorityNum: 2,
      effectiveObjects: '研发部门',
      excludeObjects: '无',
      actualDevices: 89,
      totalDevices: 95,
      hits: 1876
    },
    {
      id: '3',
      name: '客户资料保护',
      type: 'outbound',
      status: 'inactive',
      priority: 'medium',
      description: '保护客户相关资料，防止泄露',
      rules: 8,
      lastModified: '2024-01-08',
      coverage: 78,
      enabled: false,
      priorityNum: 3,
      effectiveObjects: '销售部门',
      excludeObjects: '销售总监',
      actualDevices: 0,
      totalDevices: 67,
      hits: 0
    },
    {
      id: '4',
      name: '财务数据管控',
      type: 'outbound',
      status: 'active',
      priority: 'high',
      description: '严格管控财务相关敏感数据的外发',
      rules: 10,
      lastModified: '2024-01-14',
      coverage: 95,
      enabled: true,
      priorityNum: 4,
      effectiveObjects: '财务部门',
      excludeObjects: '财务总监',
      actualDevices: 78,
      totalDevices: 82,
      hits: 1234
    },

    {
      id: '6',
      name: '文件分类标签',
      type: 'labeling',
      status: 'active',
      priority: 'low',
      description: '自动为文件添加敏感度分类标签',
      rules: 4,
      lastModified: '2024-01-09',
      coverage: 88
    },
    {
      id: '7',
      name: '即时通讯阻断',
      type: 'channel_block',
      status: 'active',
      priority: 'high',
      description: '阻断通过即时通讯工具发送敏感文件',
      rules: 8,
      lastModified: '2024-01-15',
      coverage: 90
    },
    {
      id: '8',
      name: '邮件通道阻断',
      type: 'channel_block',
      status: 'active',
      priority: 'medium',
      description: '阻断通过邮件发送敏感文件',
      rules: 6,
      lastModified: '2024-01-13',
      coverage: 85
    },
    {
      id: '9',
      name: '文档水印策略',
      type: 'watermark',
      status: 'active',
      priority: 'medium',
      description: '为敏感文档自动添加水印标识',
      rules: 5,
      lastModified: '2024-01-12',
      coverage: 75
    },
    {
      id: '10',
      name: 'USB设备管控',
      type: 'peripheral',
      status: 'active',
      priority: 'high',
      description: '管控USB等外设的文件传输行为',
      rules: 7,
      lastModified: '2024-01-14',
      coverage: 88
    },
    {
      id: '11',
      name: '移动设备管控',
      type: 'peripheral',
      status: 'inactive',
      priority: 'medium',
      description: '管控移动设备的文件访问权限',
      rules: 4,
      lastModified: '2024-01-10',
      coverage: 60
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-red-100 text-red-800'
      case 'draft':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'outbound':
        const outboundPolicies = policies.filter(p => p.type === 'outbound')
        const enabledPolicies = outboundPolicies.filter(p => p.enabled).length
        const disabledPolicies = outboundPolicies.length - enabledPolicies
        
        // 生效设备统计
        const latestConfigDevices = 156
        const oldConfigDevices = 89
        const noConfigDevices = 45
        
        const columns = [
          {
            title: '优先级',
            dataIndex: 'priorityNum',
            key: 'priorityNum',
            width: 100,
            render: (priority: number, record: any) => (
              <input 
                type="number" 
                min="0" 
                max="100" 
                value={priority}
                className="w-16 px-2 py-1 border border-gray-300 rounded text-center text-sm"
                onChange={(e) => {
                  console.log(`更新策略 ${record.id} 优先级为: ${e.target.value}`)
                }}
              />
            )
          },
          {
            title: '策略名称/ID',
            dataIndex: 'name',
            key: 'name',
            render: (name: string, record: any) => (
              <div>
                <div className="font-medium text-gray-900">{name}</div>
                <div className="text-sm text-gray-500">ID: {record.id}</div>
              </div>
            )
          },
          {
            title: '生效对象',
            dataIndex: 'effectiveObjects',
            key: 'effectiveObjects',
            render: (objects: string) => (
              <span className="text-sm text-gray-700">{objects}</span>
            )
          },
          {
            title: '排除对象',
            dataIndex: 'excludeObjects',
            key: 'excludeObjects',
            render: (objects: string) => (
              <span className="text-sm text-gray-700">{objects || '无'}</span>
            )
          },
          {
            title: '实际生效设备/应生效设备',
            key: 'devices',
            render: (value: any, record: any) => {
              const actualDevices = record.actualDevices || 0;
              const totalDevices = record.totalDevices || 0;
              const percent = totalDevices > 0 ? Math.round((actualDevices / totalDevices) * 100) : 0;
              
              return (
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{actualDevices}/{totalDevices}</span>
                  <Progress 
                    percent={percent}
                    size="small"
                    style={{ width: 60 }}
                  />
                </div>
              );
            }
          },
          {
            title: '命中日志数',
            dataIndex: 'hits',
            key: 'hits',
            render: (hits: number) => (
              <span className="text-sm font-medium text-blue-600">{hits?.toLocaleString() || 0}</span>
            )
          },
          {
            title: '生效状态',
            dataIndex: 'enabled',
            key: 'enabled',
            render: (enabled: boolean, record: any) => (
              <Switch 
                checked={enabled}
                onChange={(checked) => {
                  console.log(`策略 ${record.id} 状态变更为: ${checked ? '开启' : '关闭'}`)
                }}
              />
            )
          },
          {
            title: '操作',
            key: 'actions',
            width: 120,
            render: (value: any, record: any) => (
              <div className="flex items-center space-x-2">
                <button 
                  className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                  title="复制"
                  onClick={() => console.log(`复制策略 ${record.id}`)}
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button 
                  className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                  title="编辑"
                  onClick={() => console.log(`编辑策略 ${record.id}`)}
                >
                  <Edit className="w-4 h-4" />
                </button>
                <Dropdown
                  droplist={
                    <Menu>
                      <Menu.Item key="delete" onClick={() => console.log(`删除策略 ${record.id}`)}>
                        <div className="flex items-center space-x-2 text-red-600">
                          <Trash2 className="w-4 h-4" />
                          <span>删除</span>
                        </div>
                      </Menu.Item>
                      <Menu.Item key="toggle" onClick={() => console.log(`切换策略 ${record.id} 状态`)}>
                        <div className="flex items-center space-x-2">
                          <Settings className="w-4 h-4" />
                          <span>策略生效状态</span>
                        </div>
                      </Menu.Item>
                    </Menu>
                  }
                  position="bottom"
                >
                  <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </Dropdown>
              </div>
            )
          }
        ]
        
        return (
          <div className="space-y-6">
            {/* 策略概览 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">策略数统计</h3>
                  <Shield className="w-5 h-5 text-blue-500" />
                </div>
                <div className="h-48">
                  <ReactECharts
                    option={{
                      tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b}: {c} ({d}%)',
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        borderColor: 'transparent',
                        textStyle: {
                          color: '#fff',
                          fontSize: 12
                        }
                      },
                      legend: {
                        orient: 'vertical',
                        left: 'left',
                        top: 'center',
                        data: ['已开启', '未开启'],
                        textStyle: {
                          fontSize: 12,
                          color: '#666'
                        },
                        itemWidth: 12,
                        itemHeight: 12
                      },
                      series: [
                        {
                          name: '策略状态',
                          type: 'pie',
                          radius: ['30%', '55%'],
                          center: ['65%', '50%'],
                          avoidLabelOverlap: false,
                          label: {
                            show: false,
                            position: 'center'
                          },
                          emphasis: {
                            label: {
                              show: true,
                              fontSize: '16',
                              fontWeight: 'bold',
                              color: '#333'
                            },
                            itemStyle: {
                              shadowBlur: 10,
                              shadowOffsetX: 0,
                              shadowColor: 'rgba(0, 0, 0, 0.3)'
                            }
                          },
                          labelLine: {
                            show: false
                          },
                          itemStyle: {
                            borderRadius: 4,
                            shadowBlur: 5,
                            shadowColor: 'rgba(0, 0, 0, 0.1)'
                          },
                          data: [
                            {
                              value: enabledPolicies,
                              name: '已开启',
                              itemStyle: { 
                                color: {
                                  type: 'linear',
                                  x: 0,
                                  y: 0,
                                  x2: 1,
                                  y2: 1,
                                  colorStops: [
                                    { offset: 0, color: '#10b981' },
                                    { offset: 1, color: '#059669' }
                                  ]
                                }
                              }
                            },
                            {
                              value: disabledPolicies,
                              name: '未开启',
                              itemStyle: { 
                                color: {
                                  type: 'linear',
                                  x: 0,
                                  y: 0,
                                  x2: 1,
                                  y2: 1,
                                  colorStops: [
                                    { offset: 0, color: '#ef4444' },
                                    { offset: 1, color: '#dc2626' }
                                  ]
                                }
                              }
                            }
                          ]
                        }
                      ]
                    }}
                    style={{ height: '100%', width: '100%' }}
                  />
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">生效设备数统计</h3>
                  <Database className="w-5 h-5 text-green-500" />
                </div>
                <div className="h-48">
                  <ReactECharts
                    option={{
                      tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b}: {c} ({d}%)',
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        borderColor: 'transparent',
                        textStyle: {
                          color: '#fff',
                          fontSize: 12
                        }
                      },
                      legend: {
                        orient: 'vertical',
                        left: 'left',
                        top: 'center',
                        data: ['已拉取最新配置', '拉取到配置，但非最新', '未拉取到任何配置'],
                        textStyle: {
                          fontSize: 11,
                          color: '#666'
                        },
                        itemWidth: 12,
                        itemHeight: 12
                      },
                      series: [
                        {
                          name: '设备配置状态',
                          type: 'pie',
                          radius: ['30%', '55%'],
                          center: ['65%', '50%'],
                          avoidLabelOverlap: false,
                          label: {
                            show: false,
                            position: 'center'
                          },
                          emphasis: {
                            label: {
                              show: true,
                              fontSize: '16',
                              fontWeight: 'bold',
                              color: '#333'
                            },
                            itemStyle: {
                              shadowBlur: 10,
                              shadowOffsetX: 0,
                              shadowColor: 'rgba(0, 0, 0, 0.3)'
                            }
                          },
                          labelLine: {
                            show: false
                          },
                          itemStyle: {
                            borderRadius: 4,
                            shadowBlur: 5,
                            shadowColor: 'rgba(0, 0, 0, 0.1)'
                          },
                          data: [
                            {
                              value: latestConfigDevices,
                              name: '已拉取最新配置',
                              itemStyle: { 
                                color: {
                                  type: 'linear',
                                  x: 0,
                                  y: 0,
                                  x2: 1,
                                  y2: 1,
                                  colorStops: [
                                    { offset: 0, color: '#10b981' },
                                    { offset: 1, color: '#059669' }
                                  ]
                                }
                              }
                            },
                            {
                              value: oldConfigDevices,
                              name: '拉取到配置，但非最新',
                              itemStyle: { 
                                color: {
                                  type: 'linear',
                                  x: 0,
                                  y: 0,
                                  x2: 1,
                                  y2: 1,
                                  colorStops: [
                                    { offset: 0, color: '#f59e0b' },
                                    { offset: 1, color: '#d97706' }
                                  ]
                                }
                              }
                            },
                            {
                              value: noConfigDevices,
                              name: '未拉取到任何配置',
                              itemStyle: { 
                                color: {
                                  type: 'linear',
                                  x: 0,
                                  y: 0,
                                  x2: 1,
                                  y2: 1,
                                  colorStops: [
                                    { offset: 0, color: '#ef4444' },
                                    { offset: 1, color: '#dc2626' }
                                  ]
                                }
                              }
                            }
                          ]
                        }
                      ]
                    }}
                    style={{ height: '100%', width: '100%' }}
                  />
                </div>
              </Card>
            </div>
            
            {/* 策略表格 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">文件外发管控策略</h3>
                <button 
                  onClick={handleCreatePolicy}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  新建策略
                </button>
              </div>
              <div className="p-6">
                <Table
                  columns={columns}
                  data={outboundPolicies}
                  rowKey="id"
                  pagination={{
                     pageSize: 10,
                     showTotal: true,
                     showJumper: true
                   }}
                  border={{
                    wrapper: true,
                    cell: true
                  }}
                  stripe
                  hover
                />
              </div>
            </div>
          </div>
        )



      case 'labeling':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">文件标签管控</h3>
              <button 
                onClick={handleCreatePolicy}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                新建策略
              </button>
            </div>
            <div className="space-y-4">
              {policies.filter(p => p.type === 'labeling').map((policy) => (
                <div key={policy.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{policy.name}</h4>
                      <p className="text-sm text-gray-600">{policy.description}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(policy.status)}`}>
                        {policy.status === 'active' ? '活跃' : '停用'}
                      </span>
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'general':
        return (
          <div className="space-y-6">
            {/* 通用配置选项 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">全局设置</h3>
                  <Settings className="w-5 h-5 text-gray-400" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">启用实时监控</span>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">自动阻断高风险操作</span>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">发送邮件通知</span>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors">
                      <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">系统参数</h3>
                  <Database className="w-5 h-5 text-gray-400" />
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">日志保留天数</label>
                    <input type="number" value="90" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">最大文件扫描大小(MB)</label>
                    <input type="number" value="100" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">并发扫描线程数</label>
                    <input type="number" value="4" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'channel_block':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">通道阻断策略</h3>
              <button 
                onClick={handleCreatePolicy}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                新建策略
              </button>
            </div>
            <div className="space-y-4">
              {policies.filter(p => p.type === 'channel_block').map((policy) => (
                <div key={policy.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{policy.name}</h4>
                      <p className="text-sm text-gray-600">{policy.description}</p>
                      <div className="mt-2 flex items-center space-x-4">
                        <span className="text-xs text-gray-500">规则数: {policy.rules}</span>
                        <span className="text-xs text-gray-500">覆盖率: {policy.coverage}%</span>
                        <span className="text-xs text-gray-500">更新时间: {policy.lastModified}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(policy.status)}`}>
                        {policy.status === 'active' ? '活跃' : '停用'}
                      </span>
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'watermark':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">水印管控策略</h3>
              <button 
                onClick={handleCreatePolicy}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                新建策略
              </button>
            </div>
            <div className="space-y-4">
              {policies.filter(p => p.type === 'watermark').map((policy) => (
                <div key={policy.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{policy.name}</h4>
                      <p className="text-sm text-gray-600">{policy.description}</p>
                      <div className="mt-2 flex items-center space-x-4">
                        <span className="text-xs text-gray-500">规则数: {policy.rules}</span>
                        <span className="text-xs text-gray-500">覆盖率: {policy.coverage}%</span>
                        <span className="text-xs text-gray-500">更新时间: {policy.lastModified}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(policy.status)}`}>
                        {policy.status === 'active' ? '活跃' : '停用'}
                      </span>
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'peripheral':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">外设管控策略</h3>
              <button 
                onClick={handleCreatePolicy}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                新建策略
              </button>
            </div>
            <div className="space-y-4">
              {policies.filter(p => p.type === 'peripheral').map((policy) => (
                <div key={policy.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{policy.name}</h4>
                      <p className="text-sm text-gray-600">{policy.description}</p>
                      <div className="mt-2 flex items-center space-x-4">
                        <span className="text-xs text-gray-500">规则数: {policy.rules}</span>
                        <span className="text-xs text-gray-500">覆盖率: {policy.coverage}%</span>
                        <span className="text-xs text-gray-500">更新时间: {policy.lastModified}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(policy.status)}`}>
                        {policy.status === 'active' ? '活跃' : '停用'}
                      </span>
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页头 */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">策略中心</h1>
              <p className="mt-2 text-sm text-gray-600">
                统一管理和配置各类安全策略，包括文件外发管控、标签管控等
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab导航 */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="px-6">
          <nav className="flex space-x-6">
            <button
              onClick={() => setActiveTab('outbound')}
              className={`py-3 px-1 text-sm font-medium transition-colors ${
                activeTab === 'outbound'
                  ? 'text-blue-600 border-b-2 border-blue-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Upload className="w-4 h-4" />
                <span>文件外发管控</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('labeling')}
              className={`py-3 px-1 text-sm font-medium transition-colors ${
                activeTab === 'labeling'
                  ? 'text-blue-600 border-b-2 border-blue-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4" />
                <span>文件标签管控</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('channel_block')}
              className={`py-3 px-1 text-sm font-medium transition-colors ${
                activeTab === 'channel_block'
                  ? 'text-blue-600 border-b-2 border-blue-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Ban className="w-4 h-4" />
                <span>通道阻断策略</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('watermark')}
              className={`py-3 px-1 text-sm font-medium transition-colors ${
                activeTab === 'watermark'
                  ? 'text-blue-600 border-b-2 border-blue-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <FileImage className="w-4 h-4" />
                <span>水印管控策略</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('peripheral')}
              className={`py-3 px-1 text-sm font-medium transition-colors ${
                activeTab === 'peripheral'
                  ? 'text-blue-600 border-b-2 border-blue-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Usb className="w-4 h-4" />
                <span>外设管控策略</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('general')}
              className={`py-3 px-1 text-sm font-medium transition-colors ${
                activeTab === 'general'
                  ? 'text-blue-600 border-b-2 border-blue-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>通用配置</span>
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* 主内容区域 */}
      <div className="px-6 py-6">
        {renderTabContent()}
      </div>
    </div>
  )
}

export default PolicyCenter