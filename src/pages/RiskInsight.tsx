import React, { useState } from 'react'
import { Eye, Users, AlertTriangle, TrendingUp, Filter, Search, Download, MoreHorizontal, Calendar, Brain, ArrowRight, Activity } from 'lucide-react'
import { Button } from '../components/ui'

interface RiskEmployee {
  id: string
  name: string
  department: string
  position: string
  riskLevel: 'high' | 'medium' | 'low'
  riskScore: number
  violations: number
  lastViolation: string
  avatar?: string
}

interface RiskBehavior {
  id: string
  type: string
  description: string
  frequency: number
  riskLevel: 'high' | 'medium' | 'low'
  trend: 'up' | 'down' | 'stable'
}

interface InferenceRecord {
  id: string
  completionTime: string
  user: string
  eventTimeSpan: string
  eventCount: number
  conclusion: '疑似主动涉密' | '无法判断' | '可疑'
  humanFeedback: string
  details: string
}

interface FlowData {
  coveredEmployees: number
  behaviorEvents: number
  aiInferences: number
  filteredRiskBehaviors: number
}

const RiskInsight: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'employees' | 'behaviors'>('employees')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterLevel, setFilterLevel] = useState<'all' | 'high' | 'medium' | 'low'>('all')
  const [dateRange, setDateRange] = useState('最近7天')
  const [showAIInsight, setShowAIInsight] = useState(false)

  // 模拟风险员工数据
  const riskEmployees: RiskEmployee[] = [
    {
      id: '1',
      name: '张三',
      department: '技术部',
      position: '高级工程师',
      riskLevel: 'high',
      riskScore: 85,
      violations: 12,
      lastViolation: '2024-01-15 14:30'
    },
    {
      id: '2',
      name: '李四',
      department: '财务部',
      position: '财务专员',
      riskLevel: 'medium',
      riskScore: 65,
      violations: 6,
      lastViolation: '2024-01-14 09:15'
    },
    {
      id: '3',
      name: '王五',
      department: '人事部',
      position: '人事经理',
      riskLevel: 'low',
      riskScore: 35,
      violations: 2,
      lastViolation: '2024-01-10 16:45'
    }
  ]

  // 模拟风险行为数据
  const riskBehaviors: RiskBehavior[] = [
    {
      id: '1',
      type: '异常文件下载',
      description: '大量下载敏感文件',
      frequency: 45,
      riskLevel: 'high',
      trend: 'up'
    },
    {
      id: '2',
      type: '非工作时间访问',
      description: '深夜或周末访问敏感系统',
      frequency: 23,
      riskLevel: 'medium',
      trend: 'stable'
    },
    {
      id: '3',
      type: '外发敏感邮件',
      description: '向外部邮箱发送包含敏感信息的邮件',
      frequency: 8,
      riskLevel: 'low',
      trend: 'down'
    }
  ]

  // 模拟流向图数据
  const flowData: FlowData = {
    coveredEmployees: 1250,
    behaviorEvents: 3420,
    aiInferences: 156,
    filteredRiskBehaviors: 42
  }

  // 模拟推理记录数据
  const inferenceRecords: InferenceRecord[] = [
    {
      id: '1',
      completionTime: '2024-01-15 14:30:25',
      user: '张三',
      eventTimeSpan: '2024-01-10 ~ 2024-01-15',
      eventCount: 15,
      conclusion: '疑似主动涉密',
      humanFeedback: '已确认',
      details: '详细分析报告'
    },
    {
      id: '2',
      completionTime: '2024-01-15 13:45:12',
      user: '李四',
      eventTimeSpan: '2024-01-12 ~ 2024-01-15',
      eventCount: 8,
      conclusion: '无法判断',
      humanFeedback: '待审核',
      details: '详细分析报告'
    },
    {
      id: '3',
      completionTime: '2024-01-15 12:20:08',
      user: '王五',
      eventTimeSpan: '2024-01-13 ~ 2024-01-15',
      eventCount: 12,
      conclusion: '可疑',
      humanFeedback: '误报',
      details: '详细分析报告'
    }
  ]

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-600 bg-red-50'
      case 'medium': return 'text-yellow-600 bg-yellow-50'
      case 'low': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getRiskLevelText = (level: string) => {
    switch (level) {
      case 'high': return '高风险'
      case 'medium': return '中风险'
      case 'low': return '低风险'
      default: return '未知'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-red-500" />
      case 'down': return <TrendingUp className="w-4 h-4 text-green-500 rotate-180" />
      case 'stable': return <div className="w-4 h-4 border-b-2 border-gray-400" />
      default: return null
    }
  }

  const getConclusionColor = (conclusion: string) => {
    switch (conclusion) {
      case '疑似主动涉密': return 'text-red-600 bg-red-50'
      case '可疑': return 'text-yellow-600 bg-yellow-50'
      case '无法判断': return 'text-gray-600 bg-gray-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const filteredEmployees = riskEmployees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterLevel === 'all' || employee.riskLevel === filterLevel
    return matchesSearch && matchesFilter
  })

  const filteredBehaviors = riskBehaviors.filter(behavior => {
    const matchesSearch = behavior.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         behavior.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterLevel === 'all' || behavior.riskLevel === filterLevel
    return matchesSearch && matchesFilter
  })

  return (
    <div className="p-6 space-y-6" data-guide="risk-insight">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
            <Eye className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">风险洞察</h1>
            <p className="text-gray-600">深入分析风险员工和异常行为模式</p>
          </div>
        </div>

      </div>

      {/* 顶部筛选和操作区域 */}
      <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">推理完成时间:</span>
            <select 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="最近7天">最近7天</option>
              <option value="最近30天">最近30天</option>
              <option value="最近90天">最近90天</option>
              <option value="自定义">自定义</option>
            </select>
          </div>
        </div>
        <Button 
          onClick={() => setShowAIInsight(!showAIInsight)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
        >
          <Brain className="w-4 h-4 mr-2" />
          AI风险洞察
        </Button>
      </div>



      {/* 流向图可视化 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">AI推理分析流程</h2>
          <p className="text-sm text-gray-600">从员工行为数据到风险识别的完整分析链路</p>
        </div>
        
        <div className="relative">
          {/* 流向图背景网格 */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 800 200">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#6366f1" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          {/* 流向图内容 */}
          <div className="relative flex items-center justify-between py-8 px-4">
            {/* 覆盖员工数 */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-3 shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{flowData.coveredEmployees.toLocaleString()}</div>
                <div className="text-sm text-gray-600">覆盖员工数</div>
              </div>
            </div>
            
            {/* 连接线1 */}
            <div className="flex-1 flex items-center justify-center mx-4">
              <div className="flex items-center">
                <div className="h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 flex-1 w-16"></div>
                <ArrowRight className="w-5 h-5 text-purple-500 mx-2" />
                <div className="h-0.5 bg-gradient-to-r from-purple-400 to-indigo-400 flex-1 w-16"></div>
              </div>
            </div>
            
            {/* 行为事件数 */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-3 shadow-lg">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{flowData.behaviorEvents.toLocaleString()}</div>
                <div className="text-sm text-gray-600">行为事件数</div>
              </div>
            </div>
            
            {/* 连接线2 */}
            <div className="flex-1 flex items-center justify-center mx-4">
              <div className="flex items-center">
                <div className="h-0.5 bg-gradient-to-r from-purple-400 to-indigo-400 flex-1 w-16"></div>
                <ArrowRight className="w-5 h-5 text-indigo-500 mx-2" />
                <div className="h-0.5 bg-gradient-to-r from-indigo-400 to-pink-400 flex-1 w-16"></div>
              </div>
            </div>
            
            {/* AI推理调查次数 */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center mb-3 shadow-lg">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{flowData.aiInferences}</div>
                <div className="text-sm text-gray-600">AI推理调查次数</div>
              </div>
            </div>
            
            {/* 连接线3 */}
            <div className="flex-1 flex items-center justify-center mx-4">
              <div className="flex items-center">
                <div className="h-0.5 bg-gradient-to-r from-indigo-400 to-pink-400 flex-1 w-16"></div>
                <ArrowRight className="w-5 h-5 text-pink-500 mx-2" />
                <div className="h-0.5 bg-gradient-to-r from-pink-400 to-red-400 flex-1 w-16"></div>
              </div>
            </div>
            
            {/* 过滤出的风险行为 */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center mb-3 shadow-lg">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{flowData.filteredRiskBehaviors}</div>
                <div className="text-sm text-gray-600">过滤出的风险行为</div>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* AI推理记录列表 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        {/* 列表标题和操作栏 */}
        <div className="border-b border-gray-200">
          <div className="flex items-center justify-between p-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">AI推理记录</h2>
              <p className="text-sm text-gray-600 mt-1">基于行为分析的智能推理结果</p>
            </div>
            
            <div className="flex items-center gap-4">
              {/* 搜索框 */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="搜索用户或结论..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              
              {/* 筛选器 */}
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">全部结论</option>
                <option value="疑似主动涉密">疑似主动涉密</option>
                <option value="可疑">可疑</option>
                <option value="无法判断">无法判断</option>
              </select>
            </div>
          </div>
        </div>

        {/* 表格内容 */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">推理完成时间</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用户</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">关联事件时间跨度</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">关联事件数量</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">推理结论</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">人工反馈</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {inferenceRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.completionTime}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-white font-medium text-sm">
                        {record.user.charAt(0)}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{record.user}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.eventTimeSpan}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {record.eventCount} 个事件
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getConclusionColor(record.conclusion)}`}>
                      {record.conclusion}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      record.humanFeedback === '已确认' ? 'bg-green-100 text-green-800' :
                      record.humanFeedback === '误报' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.humanFeedback}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-purple-600 hover:text-purple-900 transition-colors">
                      AI推理详情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default RiskInsight