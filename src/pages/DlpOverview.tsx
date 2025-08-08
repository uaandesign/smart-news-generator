import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  FileText, 
  TrendingUp, 
  AlertTriangle, 
  Calendar,
  Scan,
  ChevronUp,
  ChevronDown,
  Activity,
  Target,
  Zap,
  Database,
  Lock,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Globe,
  Wifi,
  Smartphone,
  Monitor,
  Cloud,
  Mail,
  MessageSquare,
  HardDrive,
  AlertCircle,
  TrendingDown,
  BarChart3,
  PieChart,
  Loader2,
  Search,
  Building2,
  User,
  RotateCcw,
  Settings,
  Upload
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts';

const DlpOverview: React.FC = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('7天');
  const [trendView, setTrendView] = useState<'events' | 'employees'>('events');
  const [riskTrendView, setRiskTrendView] = useState<'events' | 'employees'>('events');
  const [policyView, setPolicyView] = useState<'block' | 'audit'>('block');
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [scanResults, setScanResults] = useState<any>(null);
  const [aiAnalysisView, setAiAnalysisView] = useState<'content' | 'operation'>('content');
  const [riskView, setRiskView] = useState<'user' | 'department'>('user');
  const [searchDepartment, setSearchDepartment] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('根部门');
  const [visibleLines, setVisibleLines] = useState({ block: true, audit: true });
  const [isInitialized, setIsInitialized] = useState(false); // 跟踪数据是否已初始化
  const [showPolicyConfig, setShowPolicyConfig] = useState(false); // 策略配置弹窗
  const [showPolicyResult, setShowPolicyResult] = useState(false);
  const [generatedPolicy, setGeneratedPolicy] = useState(null);
  const [policyConfigData, setPolicyConfigData] = useState({
    companyType: '',
    companySize: '',
    classificationRule: 'builtin',
    customFile: null
  });

  // 模拟数据 - 根据初始化状态显示
  const getOverviewData = () => {
    if (!isInitialized) {
      return {
        devices: 0,
        personnel: 0,
        policies: 0
      };
    }
    return {
      devices: 1248,
      personnel: 856,
      policies: 32
    };
  };
  
  const overviewData = getOverviewData();

  const topBlockPolicies = [
    { name: '敏感文件外发检测', hits: 156, newToday: 23, trend: 'up' },
    { name: 'USB设备管控', hits: 134, newToday: 15, trend: 'up' },
    { name: '邮件附件检测', hits: 98, newToday: 18, trend: 'down' },
    { name: '云盘上传监控', hits: 87, newToday: 12, trend: 'up' },
    { name: '打印行为管控', hits: 76, newToday: 8, trend: 'down' }
  ];

  const topAuditPolicies = [
    { name: '文件访问审计', hits: 234, newToday: 45, trend: 'up' },
    { name: '网络行为审计', hits: 189, newToday: 32, trend: 'up' },
    { name: '应用使用审计', hits: 156, newToday: 28, trend: 'down' },
    { name: '系统操作审计', hits: 123, newToday: 21, trend: 'up' },
    { name: '数据库访问审计', hits: 98, newToday: 16, trend: 'down' }
  ];

  // AI智能分析数据
  const fileContentData = [
    { name: '非企业数据', value: 45, color: '#10b981' },
    { name: '企业数据', value: 35, color: '#f59e0b' },
    { name: '无法判断', value: 20, color: '#6b7280' }
  ];

  const operationTypeData = [
    { name: '内部流转', value: 60, color: '#3b82f6' },
    { name: '外部流转', value: 25, color: '#ef4444' },
    { name: '无法判断', value: 15, color: '#6b7280' }
  ];

  // Top5外发风险数据
  const top5RiskUsers = [
    { name: '张三', department: '技术部', riskScore: 95, events: 12 },
    { name: '李四', department: '销售部', riskScore: 88, events: 8 },
    { name: '王五', department: '财务部', riskScore: 82, events: 6 },
    { name: '赵六', department: '人事部', riskScore: 76, events: 5 },
    { name: '钱七', department: '市场部', riskScore: 71, events: 4 }
  ];

  const top5RiskDepartments = [
    { name: '技术部', riskScore: 92, events: 45, users: 23 },
    { name: '销售部', riskScore: 85, events: 32, users: 18 },
    { name: '财务部', riskScore: 78, events: 28, users: 12 },
    { name: '市场部', riskScore: 72, events: 21, users: 15 },
    { name: '人事部', riskScore: 68, events: 18, users: 8 }
  ];

  const departmentOptions = ['根部门', '技术部', '销售部', '财务部', '市场部', '人事部', '运营部'];

  const topOutboundChannels = [
    { name: '微信', count: 156, percentage: 22 },
    { name: 'QQ', count: 134, percentage: 19 },
    { name: '钉钉', count: 98, percentage: 14 },
    { name: '企业邮箱', count: 87, percentage: 12 },
    { name: '百度网盘', count: 76, percentage: 11 }
  ];

  const eventTrendData = [
    { date: '01-15', events: 45, riskEmployees: 12, block: 15, audit: 30 },
    { date: '01-16', events: 52, riskEmployees: 15, block: 18, audit: 34 },
    { date: '01-17', events: 38, riskEmployees: 8, block: 12, audit: 26 },
    { date: '01-18', events: 67, riskEmployees: 18, block: 22, audit: 45 },
    { date: '01-19', events: 43, riskEmployees: 11, block: 14, audit: 29 },
    { date: '01-20', events: 58, riskEmployees: 14, block: 19, audit: 39 },
    { date: '01-21', events: 72, riskEmployees: 20, block: 24, audit: 48 },
    { date: '01-22', events: 55, riskEmployees: 16, block: 20, audit: 35 },
    { date: '01-23', events: 61, riskEmployees: 17, block: 23, audit: 38 },
    { date: '01-24', events: 49, riskEmployees: 13, block: 17, audit: 32 },
    { date: '01-25', events: 68, riskEmployees: 19, block: 25, audit: 43 },
    { date: '01-26', events: 54, riskEmployees: 15, block: 18, audit: 36 },
    { date: '01-27', events: 63, riskEmployees: 18, block: 22, audit: 41 },
    { date: '01-28', events: 76, riskEmployees: 22, block: 28, audit: 48 },
    { date: '01-29', events: 59, riskEmployees: 16, block: 21, audit: 38 },
    { date: '01-30', events: 71, riskEmployees: 20, block: 26, audit: 45 },
    { date: '01-31', events: 44, riskEmployees: 12, block: 16, audit: 28 },
    { date: '02-01', events: 66, riskEmployees: 19, block: 24, audit: 42 },
    { date: '02-02', events: 53, riskEmployees: 14, block: 19, audit: 34 },
    { date: '02-03', events: 78, riskEmployees: 23, block: 29, audit: 49 },
    { date: '02-04', events: 47, riskEmployees: 13, block: 17, audit: 30 },
    { date: '02-05', events: 62, riskEmployees: 17, block: 22, audit: 40 },
    { date: '02-06', events: 69, riskEmployees: 21, block: 25, audit: 44 },
    { date: '02-07', events: 56, riskEmployees: 15, block: 20, audit: 36 },
    { date: '02-08', events: 73, riskEmployees: 22, block: 27, audit: 46 },
    { date: '02-09', events: 51, riskEmployees: 14, block: 18, audit: 33 },
    { date: '02-10', events: 64, riskEmployees: 18, block: 23, audit: 41 },
    { date: '02-11', events: 77, riskEmployees: 24, block: 28, audit: 49 }
  ];



  const handleSmartScan = () => {
    // 如果未初始化，显示策略配置弹窗
    if (!isInitialized) {
      setShowPolicyConfig(true);
      return;
    }
    
    setIsScanning(true);
    setScanComplete(false);
    
    // 模拟扫描过程
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      setScanResults({
        summary: '本次AI智能分析发现3个高风险策略需要优化，检测到5个异常行为模式，建议立即处理2个紧急安全事件。系统综合评估当前数据安全防护等级为中等，存在潜在风险点需要关注。',
        suggestions: [
          {
            text: '优化USB设备管控策略，减少30%误报率',
            effect: '预计可降低误报率30%，提升用户体验，减少IT支持工单50%',
            priority: 'high'
          },
          {
            text: '加强研发部门邮件外发监控，建议设置二次审批',
            effect: '可有效防止源代码泄露，预计拦截率提升85%，保护核心技术资产',
            priority: 'high'
          },
          {
            text: '更新敏感文件识别规则，提升检测准确率15%',
            effect: '识别准确率从78%提升至93%，减少漏检风险，增强数据保护能力',
            priority: 'medium'
          }
        ]
      });
    }, 3000);
  };

  const handleInitialize = () => {
    // 清空所有数据
    setIsInitialized(false);
    setScanComplete(false);
    setScanResults(null);
    
    // 重置其他状态
    setAiAnalysisView('content');
    setRiskView('user');
    setSearchDepartment('');
    setSelectedTimeRange('7天');
    
    // 显示提示信息
    alert('数据已清空，请点击AI智能分析开始配置基础数据防泄漏策略');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页头 */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">数据安全概览</h1>
              <p className="mt-2 text-sm text-gray-600">
                全面监控企业数据安全状况，实时掌握数据防泄漏策略执行效果，为数据安全决策提供科学依据
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleSmartScan}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Zap className="w-4 h-4 mr-2" />
                AI智能分析
              </button>
              <button
                onClick={handleInitialize}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white text-sm font-semibold rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                初始化
              </button>
              <div className="relative">
                <select
                  value={selectedTimeRange}
                  onChange={(e) => setSelectedTimeRange(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="7天">最近7天</option>
                  <option value="30天">最近30天</option>
                  <option value="90天">最近90天</option>
                </select>
                <Calendar className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">

        
        {/* 概览统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">设备数</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{overviewData.devices.toLocaleString()}</p>
                <p className="text-sm text-green-600 mt-1">+12 较昨日</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">人员数</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{overviewData.personnel.toLocaleString()}</p>
                <p className="text-sm text-green-600 mt-1">+5 较昨日</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">策略数</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{overviewData.policies}</p>
                <p className="text-sm text-orange-600 mt-1">+2 较昨日</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <FileText className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>





        {/* AI行为分析和TOP5外发风险 - 横向排列 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* AI行为分析 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">AI行为分析</h3>
              <AlertTriangle className="w-5 h-5 text-gray-400" />
            </div>
            
            {/* AI分析类型切换 */}
            <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
              <button
                onClick={() => setAiAnalysisView('content')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  aiAnalysisView === 'content'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                文件内容识别
              </button>
              <button
                onClick={() => setAiAnalysisView('operation')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  aiAnalysisView === 'operation'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                外发操作识别
              </button>
            </div>
            
            {/* AI分析图表和数据 */}
            {isInitialized ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
                <div className="h-48 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={aiAnalysisView === 'content' ? fileContentData : operationTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {(aiAnalysisView === 'content' ? fileContentData : operationTypeData).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="space-y-2 flex flex-col justify-center">
                  {(aiAnalysisView === 'content' ? fileContentData : operationTypeData).map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="text-xs font-medium text-gray-900">{item.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-900">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-500">暂无数据</p>
                  <p className="text-xs text-gray-400 mt-1">请先完成系统初始化</p>
                </div>
              </div>
            )}
          </div>
          
          {/* TOP5外发风险 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">TOP5外发风险</h3>
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            
            {isInitialized ? (
              <>
                {/* 用户/部门切换 */}
                <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
                  <button
                    onClick={() => setRiskView('user')}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                      riskView === 'user'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <User className="w-3 h-3 mr-1 inline" />用户
                  </button>
                  <button
                    onClick={() => setRiskView('department')}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                      riskView === 'department'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Building2 className="w-3 h-3 mr-1 inline" />部门
                  </button>
                </div>
                
                {/* 部门搜索 */}
                {riskView === 'department' && (
                  <div className="mb-4">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400" />
                      <input
                        type="text"
                        placeholder="搜索部门..."
                        value={searchDepartment}
                        onChange={(e) => setSearchDepartment(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}
                
                <div className="space-y-2">
                  {(riskView === 'user' ? top5RiskUsers : top5RiskDepartments).map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center justify-center w-5 h-5 bg-red-100 text-red-600 rounded-full text-xs font-semibold">
                          {index + 1}
                        </div>
                        <div>
                          <div className="text-xs font-medium text-gray-900">{item.name}</div>
                          {riskView === 'user' && (
                            <div className="text-xs text-gray-500">{item.department}</div>
                          )}
                          {riskView === 'department' && (
                            <div className="text-xs text-gray-500">{item.users}人</div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-semibold text-red-600">{item.riskScore}</div>
                        <div className="text-xs text-gray-500">{item.events}次事件</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-500">暂无数据</p>
                  <p className="text-xs text-gray-400 mt-1">请先完成系统初始化</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI优化策略建议模块 - 克制色彩设计 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              AI优化策略建议
            </h3>
            <div className="text-sm text-gray-500">基于智能分析结果</div>
          </div>
          
          {isInitialized ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative p-5 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md group">
                <div className="absolute top-3 right-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-sm">
                    <AlertTriangle className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="mb-4">
                  <h4 className="text-base font-bold text-gray-900 mb-2">优化USB设备管控策略</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">减少30%误报率，提升用户体验</p>
                </div>
                <div className="mt-4 p-3 bg-white/70 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-gray-700">预期效果</span>
                    <span className="text-xs font-bold text-gray-800">-30%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div className="bg-gray-600 h-2 rounded-full" style={{width: '70%'}}></div>
                  </div>
                  <div className="text-xs text-gray-600 font-medium">降低误报率，减少IT支持工单50%</div>
                </div>
              </div>
              
              <div className="relative p-5 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md group">
                <div className="absolute top-3 right-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-sm">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="mb-4">
                  <h4 className="text-base font-bold text-slate-900 mb-2">加强邮件外发监控</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">研发部门设置二次审批机制</p>
                </div>
                <div className="mt-4 p-3 bg-white/70 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-slate-700">预期效果</span>
                    <span className="text-xs font-bold text-slate-800">+85%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 mb-2">
                    <div className="bg-slate-600 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                  <div className="text-xs text-slate-600 font-medium">防止源代码泄露，保护核心技术资产</div>
                </div>
              </div>
              
              <div className="relative p-5 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md group">
                <div className="absolute top-3 right-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-sm">
                    <TrendingUp className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="mb-4">
                  <h4 className="text-base font-bold text-zinc-900 mb-2">更新敏感文件识别规则</h4>
                  <p className="text-sm text-zinc-700 leading-relaxed">提升检测准确率15%</p>
                </div>
                <div className="mt-4 p-3 bg-white/70 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-zinc-700">预期效果</span>
                    <span className="text-xs font-bold text-zinc-800">+15%</span>
                  </div>
                  <div className="w-full bg-zinc-200 rounded-full h-2 mb-2">
                    <div className="bg-zinc-600 h-2 rounded-full" style={{width: '93%'}}></div>
                  </div>
                  <div className="text-xs text-zinc-600 font-medium">准确率从78%提升至93%，减少漏检风险</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500">暂无数据</p>
                <p className="text-xs text-gray-400 mt-1">请先完成系统初始化</p>
              </div>
            </div>
          )}
        </div>

        {/* 风险趋势分析 - 克制色彩设计 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">风险趋势分析</h3>
            <div className="flex items-center text-sm text-gray-500">
              <Activity className="w-4 h-4 mr-1" />实时监控
            </div>
          </div>
          
          {isInitialized ? (
            <>
              {/* Tab切换 */}
              <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
                <button
                  onClick={() => setRiskTrendView('events')}
                  className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    riskTrendView === 'events'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  风险事件趋势
                </button>
                <button
                  onClick={() => setRiskTrendView('employees')}
                  className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    riskTrendView === 'employees'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  风险员工趋势
                </button>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center space-x-6 text-sm">
                  {riskTrendView === 'events' ? (
                    <>
                      <div 
                        className="flex items-center space-x-2 cursor-pointer hover:opacity-75 transition-opacity"
                        onClick={() => setVisibleLines(prev => ({ ...prev, block: !prev.block }))}
                      >
                        <div className={`w-3 h-3 bg-red-500 rounded-full ${!visibleLines.block ? 'opacity-30' : ''}`}></div>
                        <span className={`text-gray-600 ${!visibleLines.block ? 'opacity-30' : ''}`}>阻断</span>
                      </div>
                      <div 
                        className="flex items-center space-x-2 cursor-pointer hover:opacity-75 transition-opacity"
                        onClick={() => setVisibleLines(prev => ({ ...prev, audit: !prev.audit }))}
                      >
                        <div className={`w-3 h-3 bg-blue-500 rounded-full ${!visibleLines.audit ? 'opacity-30' : ''}`}></div>
                        <span className={`text-gray-600 ${!visibleLines.audit ? 'opacity-30' : ''}`}>审计</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-600">风险员工数</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={eventTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#666" 
                      fontSize={12}
                      interval={3}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis stroke="#666" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                    {riskTrendView === 'events' ? (
                      <>
                        {visibleLines.block && (
                          <Line 
                            type="linear" 
                            dataKey="block" 
                            stroke="#ef4444" 
                            strokeWidth={2} 
                            dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                            name="阻断"
                          />
                        )}
                        {visibleLines.audit && (
                          <Line 
                            type="linear" 
                            dataKey="audit" 
                            stroke="#3b82f6" 
                            strokeWidth={2} 
                            dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                            name="审计"
                          />
                        )}
                      </>
                    ) : (
                      <Line 
                        type="linear" 
                        dataKey="riskEmployees" 
                        stroke="#f97316" 
                        strokeWidth={2} 
                        dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
                        name="风险员工数"
                      />
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : (
            <div className="h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Activity className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500">暂无数据</p>
                <p className="text-xs text-gray-400 mt-1">请先完成系统初始化</p>
              </div>
            </div>
          )}
        </div>

        {/* 命中策略和外发通道 - 两个div一行 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 命中策略TOP5 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">命中策略 TOP5</h3>
              <Target className="w-5 h-5 text-gray-400" />
            </div>
            
            {isInitialized ? (
              <>
                {/* Tab切换 */}
                <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
                  <button
                    onClick={() => setPolicyView('block')}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                      policyView === 'block'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    阻断策略
                  </button>
                  <button
                    onClick={() => setPolicyView('audit')}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                      policyView === 'audit'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    审计策略
                  </button>
                </div>
                
                <div className="space-y-4">
                  {(policyView === 'block' ? topBlockPolicies : topAuditPolicies).map((policy, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold">
                            {index + 1}
                          </div>
                          <span className="text-sm font-medium text-gray-900">{policy.name}</span>
                        </div>
                        {policy.trend === 'up' ? (
                          <ChevronUp className="w-4 h-4 text-green-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">总计: <span className="font-semibold text-gray-900">{policy.hits}</span></span>
                        <span className="text-gray-500">今日: <span className="font-semibold text-blue-600">+{policy.newToday}</span></span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-500">暂无数据</p>
                  <p className="text-xs text-gray-400 mt-1">请先完成系统初始化</p>
                </div>
              </div>
            )}
          </div>

          {/* 外发通道TOP5 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">外发通道 TOP5</h3>
              <TrendingUp className="w-5 h-5 text-gray-400" />
            </div>
            
            {isInitialized ? (
              <div className="space-y-4">
                {topOutboundChannels.map((channel, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-7 h-7 bg-blue-100 text-blue-600 rounded-full text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-gray-900">{channel.name}</span>
                          <div className="text-xs text-gray-500">{channel.count}次外发</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-blue-600">{channel.percentage}%</div>
                      </div>
                    </div>
                    <div className="w-full">
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500 ease-out" 
                          style={{ width: `${channel.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-500">暂无数据</p>
                  <p className="text-xs text-gray-400 mt-1">请先完成系统初始化</p>
                </div>
              </div>
            )}
          </div>
        </div>




        {/* 策略配置弹窗 */}
        {showPolicyConfig && (
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 shadow-2xl border border-gray-100 max-h-[80vh] overflow-y-auto">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Settings className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">构建基础数据防泄漏策略</h3>
                <p className="text-sm text-gray-600">请配置企业基本信息，系统将为您生成初始化策略</p>
              </div>
              
              <div className="space-y-6">
                {/* 企业类型 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">企业类型</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['科技公司', '金融机构', '制造企业', '教育机构', '医疗机构', '其他'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setPolicyConfigData({...policyConfigData, companyType: type})}
                        className={`p-3 text-sm font-medium rounded-lg border-2 transition-all ${
                          policyConfigData.companyType === type
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* 企业规模 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">企业规模</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['小型企业(50人以下)', '中型企业(50-500人)', '大型企业(500-5000人)', '超大型企业(5000人以上)'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setPolicyConfigData({...policyConfigData, companySize: size})}
                        className={`p-3 text-sm font-medium rounded-lg border-2 transition-all ${
                          policyConfigData.companySize === size
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* 分类分级规则 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">分类分级规则</label>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        id="builtin"
                        name="classificationRule"
                        value="builtin"
                        checked={policyConfigData.classificationRule === 'builtin'}
                        onChange={(e) => setPolicyConfigData({...policyConfigData, classificationRule: e.target.value})}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <label htmlFor="builtin" className="text-sm font-medium text-gray-700">使用内置规则</label>
                    </div>
                    {policyConfigData.classificationRule === 'builtin' && (
                      <div className="ml-7">
                        <select className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option>通用数据分类规则</option>
                          <option>金融行业分类规则</option>
                          <option>医疗行业分类规则</option>
                          <option>教育行业分类规则</option>
                        </select>
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        id="custom"
                        name="classificationRule"
                        value="custom"
                        checked={policyConfigData.classificationRule === 'custom'}
                        onChange={(e) => setPolicyConfigData({...policyConfigData, classificationRule: e.target.value})}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <label htmlFor="custom" className="text-sm font-medium text-gray-700">自定义上传</label>
                    </div>
                    {policyConfigData.classificationRule === 'custom' && (
                      <div className="ml-7">
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600 mb-2">点击上传或拖拽文件到此处</p>
                          <p className="text-xs text-gray-500">支持 .xlsx, .csv 格式，最大 10MB</p>
                          <input type="file" className="hidden" accept=".xlsx,.csv" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={() => setShowPolicyConfig(false)}
                  className="px-6 py-3 bg-gray-100 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-200 transition-all duration-200"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    if (!policyConfigData.companyType || !policyConfigData.companySize) {
                      alert('请完成所有必填项的配置');
                      return;
                    }
                    // 生成策略
                    const policy = {
                      companyType: policyConfigData.companyType,
                      companySize: policyConfigData.companySize,
                      classificationRule: policyConfigData.classificationRule,
                      policies: [
                        {
                          name: '敏感文件外发控制',
                          description: '检测并阻止包含身份证、银行卡等敏感信息的文件外发',
                          action: '阻断',
                          priority: '高'
                        },
                        {
                          name: '邮件附件审计',
                          description: '对所有邮件附件进行内容扫描和记录',
                          action: '审计',
                          priority: '中'
                        },
                        {
                          name: 'USB设备管控',
                          description: '限制USB存储设备的使用，防止数据泄露',
                          action: '阻断',
                          priority: '高'
                        },
                        {
                          name: '即时通讯监控',
                          description: '监控企业即时通讯工具的文件传输行为',
                          action: '审计',
                          priority: '中'
                        }
                      ]
                    };
                    setGeneratedPolicy(policy);
                    setShowPolicyConfig(false);
                    setShowPolicyResult(true);
                  }}
                  disabled={!policyConfigData.companyType || !policyConfigData.companySize}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  生成策略
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 策略生成结果弹窗 */}
        {showPolicyResult && (
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-3xl w-full mx-4 shadow-2xl border border-gray-100 max-h-[80vh] overflow-y-auto">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">策略生成完成</h3>
                <p className="text-sm text-gray-600">基于您的企业信息，系统已为您生成以下数据防泄漏策略</p>
              </div>
              
              {generatedPolicy && (
                <div className="space-y-6">
                  {/* 企业信息摘要 */}
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                    <h4 className="text-base font-bold text-gray-900 mb-2">企业信息</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">企业类型：</span>
                        <span className="font-medium text-gray-900">{generatedPolicy.companyType}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">企业规模：</span>
                        <span className="font-medium text-gray-900">{generatedPolicy.companySize}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* 生成的策略列表 */}
                  <div>
                    <h4 className="text-base font-bold text-gray-900 mb-4">生成的策略 ({generatedPolicy.policies.length}个)</h4>
                    <div className="space-y-3">
                      {generatedPolicy.policies.map((policy, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between mb-2">
                            <h5 className="text-sm font-semibold text-gray-900">{policy.name}</h5>
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                policy.action === '阻断' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                              }`}>
                                {policy.action}
                              </span>
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                policy.priority === '高' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'
                              }`}>
                                {policy.priority}优先级
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-600">{policy.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex justify-end gap-3 mt-8">
                <button
                  onClick={() => setShowPolicyResult(false)}
                  className="px-6 py-3 bg-gray-100 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-200 transition-all duration-200"
                >
                  稍后配置
                </button>
                <button
                  onClick={() => {
                    setShowPolicyResult(false);
                    setIsInitialized(true);
                    alert('策略已启用！数据防泄漏系统开始工作。');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white text-sm font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  启用策略
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI智能分析弹窗 */}
        {(isScanning || scanComplete) && (
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-lg w-full mx-4 shadow-2xl border border-gray-100 max-h-[680px] overflow-y-auto">
              {isScanning ? (
                <div className="text-center">
                  {/* 简约雷达扫描效果 */}
                  <div className="relative w-32 h-32 mx-auto mb-8">
                    {/* 简化雷达网格 - 3层同心圆 */}
                    <div className="absolute inset-0 border-2 border-green-200 rounded-full opacity-30"></div>
                    <div className="absolute inset-4 border border-green-300 rounded-full opacity-50"></div>
                    <div className="absolute inset-8 border border-green-400 rounded-full opacity-70"></div>
                    
                    {/* 简化扫描线 */}
                    <div className="absolute inset-0 rounded-full overflow-hidden">
                      <div className="absolute top-1/2 left-1/2 w-16 h-0.5 bg-gradient-to-r from-green-500 to-transparent transform -translate-y-1/2 origin-left animate-spin" style={{ animationDuration: '2s' }}></div>
                    </div>
                    
                    {/* 中心扫描图标 */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center animate-pulse">
                        <Scan className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    
                    {/* 简化波纹效果 - 2层 */}
                    <div className="absolute inset-0 rounded-full border border-green-400 animate-ping opacity-20"></div>
                    <div className="absolute inset-2 rounded-full border border-green-300 animate-ping opacity-30" style={{ animationDelay: '0.5s' }}></div>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5 text-green-500" />
                      AI智能分析中
                    </h3>
                    <p className="text-sm text-gray-600">正在深度扫描数据安全状况，智能分析策略效果</p>
                    <div className="flex items-center justify-center space-x-1 mt-4">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5 text-green-500" />
                      AI分析完成
                    </h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-blue-500" />
                        智能分析总结
                      </h4>
                      <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-xl border border-blue-100">
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {scanResults?.summary}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Target className="w-4 h-4 text-orange-500" />
                        AI优化策略建议
                      </h4>
                      <div className="space-y-3">
                        {scanResults?.suggestions.map((suggestion: any, index: number) => (
                          <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start space-x-3">
                              <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${
                                suggestion.priority === 'high' ? 'bg-yellow-100' : 'bg-blue-100'
                              }`}>
                                {suggestion.priority === 'high' ? (
                                  <AlertTriangle className="w-3 h-3 text-yellow-600" />
                                ) : (
                                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                )}
                              </div>
                              <div className="flex-1 space-y-2">
                                <p className="text-sm font-medium text-gray-900">{suggestion.text}</p>
                                <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                                  <p className="text-xs text-green-700">
                                    <span className="font-semibold">预期效果：</span>{suggestion.effect}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3 mt-8">
                    <button
                      onClick={() => setScanComplete(false)}
                      className="px-6 py-3 bg-gray-100 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-200 transition-all duration-200 flex items-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      取消
                    </button>
                    <button
                      onClick={() => setScanComplete(false)}
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      确认优化
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DlpOverview