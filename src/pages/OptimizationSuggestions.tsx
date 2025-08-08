import React, { useState } from 'react'
import { Card, Table, Button, Tag, Space, Typography, Grid, Progress, Alert, Tabs, Modal, Descriptions, Timeline, Statistic, List, Avatar } from '@arco-design/web-react'
import { Lightbulb, TrendingUp, Settings, CheckCircle, AlertCircle, Clock, ThumbsUp, ThumbsDown, Eye, Bot, User, File } from 'lucide-react'

const { Title, Text, Paragraph } = Typography
const { Row, Col } = Grid
const TabPane = Tabs.TabPane

interface OptimizationSuggestion {
  id: string
  title: string
  category: 'performance' | 'accuracy' | 'efficiency' | 'security' | 'cost'
  priority: 'high' | 'medium' | 'low'
  impact: number
  effort: 'low' | 'medium' | 'high'
  description: string
  currentValue: number
  expectedValue: number
  status: 'pending' | 'implementing' | 'completed' | 'rejected'
  createTime: string
  estimatedTime: string
}

interface PerformanceMetric {
  name: string
  current: number
  target: number
  trend: 'up' | 'down' | 'stable'
  unit: string
  status: 'good' | 'warning' | 'critical'
}

interface BestPractice {
  id: string
  title: string
  category: string
  description: string
  benefits: string[]
  implementation: string
  difficulty: 'easy' | 'medium' | 'hard'
  adopted: boolean
}

const OptimizationSuggestions: React.FC = () => {
  const [activeTab, setActiveTab] = useState('suggestions')
  const [detailModalVisible, setDetailModalVisible] = useState(false)
  const [selectedSuggestion, setSelectedSuggestion] = useState<OptimizationSuggestion | null>(null)

  // Mock data
  const [suggestions] = useState<OptimizationSuggestion[]>([
    {
      id: '1',
      title: '优化身份证检测规则准确率',
      category: 'accuracy',
      priority: 'high',
      impact: 85,
      effort: 'medium',
      description: '当前身份证检测规则存在3.2%的误报率，建议调整正则表达式并增加校验逻辑',
      currentValue: 96.8,
      expectedValue: 99.2,
      status: 'pending',
      createTime: '2024-01-20',
      estimatedTime: '3-5天'
    },
    {
      id: '2',
      title: '减少文件扫描延迟',
      category: 'performance',
      priority: 'high',
      impact: 78,
      effort: 'high',
      description: '大文件扫描平均耗时过长，建议采用分块扫描和并行处理技术',
      currentValue: 2.5,
      expectedValue: 1.2,
      status: 'implementing',
      createTime: '2024-01-18',
      estimatedTime: '1-2周'
    },
    {
      id: '3',
      title: '优化策略匹配效率',
      category: 'efficiency',
      priority: 'medium',
      impact: 65,
      effort: 'low',
      description: '策略匹配算法可以通过缓存机制提升效率，减少重复计算',
      currentValue: 1200,
      expectedValue: 800,
      status: 'completed',
      createTime: '2024-01-15',
      estimatedTime: '2-3天'
    },
    {
      id: '4',
      title: '降低系统资源占用',
      category: 'cost',
      priority: 'medium',
      impact: 55,
      effort: 'medium',
      description: '内存使用率偏高，建议优化数据结构和垃圾回收策略',
      currentValue: 78,
      expectedValue: 65,
      status: 'pending',
      createTime: '2024-01-19',
      estimatedTime: '1周'
    },
    {
      id: '5',
      title: '增强异常检测能力',
      category: 'security',
      priority: 'low',
      impact: 42,
      effort: 'high',
      description: '当前异常检测覆盖面有限，建议引入机器学习算法提升检测能力',
      currentValue: 72,
      expectedValue: 88,
      status: 'rejected',
      createTime: '2024-01-16',
      estimatedTime: '3-4周'
    }
  ])

  const [performanceMetrics] = useState<PerformanceMetric[]>([
    {
      name: '检测准确率',
      current: 96.8,
      target: 99.0,
      trend: 'up',
      unit: '%',
      status: 'warning'
    },
    {
      name: '平均响应时间',
      current: 2.5,
      target: 1.5,
      trend: 'down',
      unit: '秒',
      status: 'warning'
    },
    {
      name: '误报率',
      current: 3.2,
      target: 1.0,
      trend: 'down',
      unit: '%',
      status: 'critical'
    },
    {
      name: '系统可用性',
      current: 99.5,
      target: 99.9,
      trend: 'stable',
      unit: '%',
      status: 'good'
    },
    {
      name: '处理吞吐量',
      current: 1200,
      target: 1500,
      trend: 'up',
      unit: '文件/小时',
      status: 'warning'
    },
    {
      name: '资源利用率',
      current: 78,
      target: 65,
      trend: 'stable',
      unit: '%',
      status: 'warning'
    }
  ])

  const [bestPractices] = useState<BestPractice[]>([
    {
      id: '1',
      title: '数据分类分级管理',
      category: '数据治理',
      description: '建立完善的数据分类分级体系，根据数据敏感度制定不同的保护策略',
      benefits: ['提高保护精准度', '降低误报率', '优化资源配置'],
      implementation: '制定数据分类标准，配置相应的检测规则和保护策略',
      difficulty: 'medium',
      adopted: true
    },
    {
      id: '2',
      title: '定期规则优化',
      category: '规则管理',
      description: '建立规则性能监控机制，定期分析和优化检测规则',
      benefits: ['提升检测准确率', '减少系统负载', '改善用户体验'],
      implementation: '设置规则性能指标监控，建立优化流程和评估机制',
      difficulty: 'easy',
      adopted: false
    },
    {
      id: '3',
      title: '用户行为基线建立',
      category: '异常检测',
      description: '基于历史数据建立用户正常行为基线，提升异常检测准确性',
      benefits: ['减少误报', '提高异常检测率', '个性化保护'],
      implementation: '收集用户行为数据，使用机器学习算法建立行为基线模型',
      difficulty: 'hard',
      adopted: false
    },
    {
      id: '4',
      title: '多层防护策略',
      category: '安全架构',
      description: '实施多层次的数据保护策略，包括网络层、应用层和数据层防护',
      benefits: ['全面防护', '降低风险', '提高安全性'],
      implementation: '在不同层次部署相应的安全控制措施和检测机制',
      difficulty: 'medium',
      adopted: true
    }
  ])

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'performance': return 'blue'
      case 'accuracy': return 'green'
      case 'efficiency': return 'orange'
      case 'security': return 'red'
      case 'cost': return 'purple'
      default: return 'gray'
    }
  }

  const getCategoryText = (category: string) => {
    switch (category) {
      case 'performance': return '性能优化'
      case 'accuracy': return '准确率提升'
      case 'efficiency': return '效率改进'
      case 'security': return '安全增强'
      case 'cost': return '成本优化'
      default: return '其他'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red'
      case 'medium': return 'orange'
      case 'low': return 'green'
      default: return 'gray'
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return '高优先级'
      case 'medium': return '中优先级'
      case 'low': return '低优先级'
      default: return '未知'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'orange'
      case 'implementing': return 'blue'
      case 'completed': return 'green'
      case 'rejected': return 'red'
      default: return 'gray'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return '待实施'
      case 'implementing': return '实施中'
      case 'completed': return '已完成'
      case 'rejected': return '已拒绝'
      default: return '未知'
    }
  }

  const getEffortText = (effort: string) => {
    switch (effort) {
      case 'low': return '低'
      case 'medium': return '中'
      case 'high': return '高'
      default: return '未知'
    }
  }

  const getMetricStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'green'
      case 'warning': return 'orange'
      case 'critical': return 'red'
      default: return 'gray'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗'
      case 'down': return '↘'
      case 'stable': return '→'
      default: return ''
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'green'
      case 'medium': return 'orange'
      case 'hard': return 'red'
      default: return 'gray'
    }
  }

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '简单'
      case 'medium': return '中等'
      case 'hard': return '困难'
      default: return '未知'
    }
  }

  const handleViewDetail = (suggestion: OptimizationSuggestion) => {
    setSelectedSuggestion(suggestion)
    setDetailModalVisible(true)
  }

  const handleImplement = (id: string) => {
    console.log('实施建议:', id)
  }

  const handleReject = (id: string) => {
    console.log('拒绝建议:', id)
  }

  const handleAdoptPractice = (id: string) => {
    console.log('采纳最佳实践:', id)
  }

  // 优化建议表格列
  const suggestionColumns = [
    {
      title: '建议标题',
      dataIndex: 'title',
      key: 'title',
      width: 200
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      width: 120,
      render: (category: string) => (
        <Tag color={getCategoryColor(category)}>{getCategoryText(category)}</Tag>
      )
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority: string) => (
        <Tag color={getPriorityColor(priority)}>{getPriorityText(priority)}</Tag>
      )
    },
    {
      title: '影响度',
      dataIndex: 'impact',
      key: 'impact',
      width: 100,
      render: (impact: number) => (
        <Progress percent={impact} size="small" />
      )
    },
    {
      title: '实施难度',
      dataIndex: 'effort',
      key: 'effort',
      width: 100,
      render: (effort: string) => getEffortText(effort)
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
      title: '预计时间',
      dataIndex: 'estimatedTime',
      key: 'estimatedTime',
      width: 100
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_: any, record: OptimizationSuggestion) => (
        <Space>
          <Button type="text" size="small" onClick={() => handleViewDetail(record)}>
            <Eye size={16} />详情
          </Button>
          {record.status === 'pending' && (
            <>
              <Button type="text" size="small" onClick={() => handleImplement(record.id)}>
                <CheckCircle size={16} />实施
              </Button>
              <Button type="text" status="danger" size="small" onClick={() => handleReject(record.id)}>
                <ThumbsDown size={16} />拒绝
              </Button>
            </>
          )}
        </Space>
      )
    }
  ]

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title heading={4}>优化建议</Title>
        <Text type='secondary'>基于系统运行数据和最佳实践，提供智能化的优化建议和性能改进方案</Text>
      </div>

      <Tabs activeTab={activeTab} onChange={setActiveTab}>
        <TabPane key="suggestions" title="优化建议">
          <Row gutter={16} style={{ marginBottom: 24 }}>
            <Col span={6}>
              <Card>
                <Statistic
                  title="待实施建议"
                  value={suggestions.filter(s => s.status === 'pending').length}
                  prefix={<Lightbulb size={16} />}
                  style={{ color: '#fa8c16' }}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="实施中"
                  value={suggestions.filter(s => s.status === 'implementing').length}
                  prefix={<Clock size={16} />}
                  style={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="已完成"
                  value={suggestions.filter(s => s.status === 'completed').length}
                  prefix={<CheckCircle size={16} />}
                  style={{ color: '#52c41a' }}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="平均影响度"
                  value={Math.round(suggestions.reduce((sum, s) => sum + s.impact, 0) / suggestions.length)}
                  suffix="%"
                  prefix={<TrendingUp size={16} />}
                  style={{ color: '#722ed1' }}
                />
              </Card>
            </Col>
          </Row>

          <Card>
            <Table
              columns={suggestionColumns}
              data={suggestions}
              pagination={{
                pageSize: 10,
                total: suggestions.length,
                showTotal: true
              }}
            />
          </Card>
        </TabPane>

        <TabPane key="performance" title="性能分析">
          <Row gutter={16}>
            {performanceMetrics.map((metric, index) => (
              <Col span={8} key={index} style={{ marginBottom: 16 }}>
                <Card>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <Text bold>{metric.name}</Text>
                    <Tag color={getMetricStatusColor(metric.status)}>
                      {metric.status === 'good' ? '良好' : metric.status === 'warning' ? '警告' : '严重'}
                    </Tag>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
                      {metric.current}{metric.unit}
                    </Text>
                    <Text type="secondary">
                      {getTrendIcon(metric.trend)} 目标: {metric.target}{metric.unit}
                    </Text>
                  </div>
                  <Progress 
                    percent={Math.min((metric.current / metric.target) * 100, 100)} 
                    size="small"
                    status={metric.status === 'good' ? 'success' : metric.status === 'warning' ? 'warning' : 'error'}
                  />
                </Card>
              </Col>
            ))}
          </Row>
        </TabPane>

        <TabPane key="practices" title="最佳实践">
          <Row gutter={16}>
            <Col span={12}>
              <Card title="推荐实践" style={{ height: 600 }}>
                <List
                  dataSource={bestPractices.filter(p => !p.adopted)}
                  render={(practice) => (
                    <List.Item
                      key={practice.id}
                      actions={[
                        <Button 
                          key="adopt" 
                          type="primary" 
                          size="small"
                          onClick={() => handleAdoptPractice(practice.id)}
                        >
                          采纳
                        </Button>
                      ]}
                    >
                      <List.Item.Meta
                        avatar={<Avatar style={{ backgroundColor: '#1890ff' }}><Lightbulb size={16} /></Avatar>}
                        title={
                          <Space>
                            {practice.title}
                            <Tag color={getDifficultyColor(practice.difficulty)}>
                              {getDifficultyText(practice.difficulty)}
                            </Tag>
                          </Space>
                        }
                        description={
                          <div>
                            <Paragraph ellipsis={{ rows: 2 }}>{practice.description}</Paragraph>
                            <div style={{ marginTop: 8 }}>
                              <Text type="secondary">分类：{practice.category}</Text>
                            </div>
                          </div>
                        }
                      />
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
            <Col span={12}>
              <Card title="已采纳实践" style={{ height: 600 }}>
                <List
                  dataSource={bestPractices.filter(p => p.adopted)}
                  render={(practice) => (
                    <List.Item key={practice.id}>
                      <List.Item.Meta
                        avatar={<Avatar style={{ backgroundColor: '#52c41a' }}><CheckCircle size={16} /></Avatar>}
                        title={
                          <Space>
                            {practice.title}
                            <Tag color="green">已采纳</Tag>
                          </Space>
                        }
                        description={
                          <div>
                            <Paragraph ellipsis={{ rows: 2 }}>{practice.description}</Paragraph>
                            <div style={{ marginTop: 8 }}>
                              <Text type="secondary">分类：{practice.category}</Text>
                            </div>
                            <div style={{ marginTop: 4 }}>
                              <Text type="success">收益：{practice.benefits.join('、')}</Text>
                            </div>
                          </div>
                        }
                      />
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          </Row>
        </TabPane>
      </Tabs>

      {/* 建议详情弹窗 */}
      <Modal
        title="优化建议详情"
        visible={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            关闭
          </Button>,
          selectedSuggestion?.status === 'pending' && (
            <Button key="implement" type="primary" onClick={() => handleImplement(selectedSuggestion.id)}>
              实施建议
            </Button>
          )
        ]}
        style={{ width: 700 }}
      >
        {selectedSuggestion && (
          <div>
            <Alert
              type={selectedSuggestion.priority === 'high' ? 'warning' : 'info'}
              title={`${getPriorityText(selectedSuggestion.priority)} - ${getCategoryText(selectedSuggestion.category)}`}
              content={selectedSuggestion.title}
              style={{ marginBottom: 16 }}
            />
            
            <Descriptions
              column={2}
              data={[
                { label: '建议分类', value: getCategoryText(selectedSuggestion.category) },
                { label: '优先级', value: getPriorityText(selectedSuggestion.priority) },
                { label: '影响度', value: `${selectedSuggestion.impact}%` },
                { label: '实施难度', value: getEffortText(selectedSuggestion.effort) },
                { label: '当前值', value: selectedSuggestion.currentValue },
                { label: '预期值', value: selectedSuggestion.expectedValue },
                { label: '预计时间', value: selectedSuggestion.estimatedTime },
                { label: '创建时间', value: selectedSuggestion.createTime },
                { label: '详细描述', value: selectedSuggestion.description, span: 2 }
              ]}
            />

            <div style={{ marginTop: 16 }}>
              <Title heading={6}>实施步骤</Title>
              <Timeline>
                <Timeline.Item>
                  <Text bold>分析现状</Text>
                  <div style={{ color: '#86909c', marginTop: 4 }}>详细分析当前系统状态和问题根因</div>
                </Timeline.Item>
                <Timeline.Item>
                  <Text bold>制定方案</Text>
                  <div style={{ color: '#86909c', marginTop: 4 }}>根据分析结果制定具体的优化方案</div>
                </Timeline.Item>
                <Timeline.Item>
                  <Text bold>测试验证</Text>
                  <div style={{ color: '#86909c', marginTop: 4 }}>在测试环境中验证优化效果</div>
                </Timeline.Item>
                <Timeline.Item>
                  <Text bold>生产部署</Text>
                  <div style={{ color: '#86909c', marginTop: 4 }}>将优化方案部署到生产环境</div>
                </Timeline.Item>
                <Timeline.Item>
                  <Text bold>效果监控</Text>
                  <div style={{ color: '#86909c', marginTop: 4 }}>持续监控优化效果并进行调整</div>
                </Timeline.Item>
              </Timeline>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default OptimizationSuggestions