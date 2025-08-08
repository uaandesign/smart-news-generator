import React, { useState } from 'react'
import { 
  Menu, 
  Home, 
  Settings, 
  File, 
  Shield, 
  Bell, 
  Lightbulb, 
  User, 
  Power, 
  BarChart3, 
  Terminal, 
  AlertTriangle, 
  Link,
  Search,
  ChevronDown,
  ChevronRight,
  Eye,
  Database,
  FolderOpen,
  FileText,
  Activity
} from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Button } from './ui'
import { Guide, useGuide, dlpGuideSteps, guideSteps } from './Guide'


interface LayoutProps {
  children: React.ReactNode
}

const AppLayout: React.FC<LayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['data-security']) // 默认展开数据安全
  const navigate = useNavigate()
  const location = useLocation()
  const { startGuide, isOpen, steps, isPersistent, closeGuide } = useGuide()
  
  const handleStartDLPGuide = () => {
    try {
      startGuide(dlpGuideSteps, false) // 页头模式不需要常驻模式
    } catch (error) {
      console.error('启动引导时出错:', error)
    }
  }

  const menuItems = [
    {
      key: '/',
      icon: <Home className="w-5 h-5" />,
      label: '首页',
      description: '系统概览和快速导航',
      type: 'single'
    },
    {
      key: 'data-security',
      icon: <Database className="w-5 h-5" />,
      label: '数据安全',
      description: '数据防泄漏相关功能',
      type: 'group',
      children: [
        {
          key: '/dlp-overview',
          icon: <BarChart3 className="w-5 h-5" />,
          label: '数据安全概览',
          description: '数据防泄漏整体状况'
        },
        {
          key: '/risk-insight',
          icon: <Eye className="w-5 h-5" />,
          label: '风险洞察',
          description: '风险员工和行为分析'
        },
        {
          key: '/event-center',
          icon: <Activity className="w-5 h-5" />,
          label: '事件中心',
          description: '事件统一管理中心'
        },
        {
          key: '/policy-center',
          icon: <FileText className="w-5 h-5" />,
          label: '策略中心',
          description: '统一策略配置管理'
        },
        {
          key: '/rule-config',
          icon: <Terminal className="w-5 h-5" />,
          label: '数据识别',
          description: '配置敏感数据识别规则'
        }
      ]
    },
    {
      key: 'common-resources',
      icon: <FolderOpen className="w-5 h-5" />,
      label: '通用资源',
      description: '通用配置和资源管理',
      type: 'group',
      children: []
    }
  ]

  const handleStartGuide = () => {
    startGuide(guideSteps.quickStart)
  }

  const toggleMenu = (menuKey: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuKey) 
        ? prev.filter(key => key !== menuKey)
        : [...prev, menuKey]
    )
  }

  const isMenuExpanded = (menuKey: string) => expandedMenus.includes(menuKey)

  const isChildActive = (children: any[]) => {
    return children.some(child => location.pathname === child.key)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 侧边栏 */}
      <div 
        className="w-280 bg-white border-r border-gray-100 flex flex-col shadow-sm"
        style={{ width: '280px' }}
      >
        {/* Logo区域 */}
        <div className="h-16 flex items-center border-b border-gray-100 justify-start px-6 overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-gray-900 text-lg font-bold whitespace-nowrap">超级客户A</span>
              <span className="text-gray-500 text-xs whitespace-nowrap">数据防泄漏管理系统</span>
            </div>
          </div>
        </div>

        {/* 菜单区域 */}
        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
          {menuItems.map(item => {
            if (item.type === 'single') {
              const isActive = location.pathname === item.key
              return (
                <div key={item.key} className="relative group">
                  <button
                    onClick={() => navigate(item.key)}
                    className={`w-full flex items-center transition-all duration-200 rounded-xl h-12 justify-start px-4 ${
                      isActive 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25' 
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                    }`}
                    data-guide={item.key === '/' ? 'welcome' : item.key.replace('/', '')}
                  >
                    <div className="flex items-center gap-3 transition-all duration-200">
                      <div className={`flex-shrink-0 transition-all duration-200 ${
                        isActive ? 'scale-110' : 'scale-100'
                      }`}>
                        {item.icon}
                      </div>
                      <span className="text-sm font-semibold">
                        {item.label}
                      </span>
                    </div>
                  </button>
                </div>
              )
            }

            if (item.type === 'group') {
              const expanded = isMenuExpanded(item.key)
              const hasActiveChild = isChildActive(item.children || [])
              
              return (
                <div key={item.key} className="relative">
                  {/* 一级导航 */}
                  <button
                    onClick={() => toggleMenu(item.key)}
                    className={`w-full flex items-center justify-between transition-all duration-200 rounded-xl h-12 px-4 ${
                      hasActiveChild
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex-shrink-0 transition-all duration-200 ${
                        hasActiveChild ? 'scale-110' : 'scale-100'
                      }`}>
                        {item.icon}
                      </div>
                      <span className="text-sm font-semibold">
                        {item.label}
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${
                      expanded ? 'rotate-90' : ''
                    }`} />
                  </button>

                  {/* 二级导航 */}
                  <div className={`overflow-hidden transition-all duration-300 ${
                    expanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="mt-1 ml-4 space-y-1">
                      {item.children?.map(child => {
                        const isChildActiveItem = location.pathname === child.key
                        return (
                          <button
                            key={child.key}
                            onClick={() => navigate(child.key)}
                            className={`w-full flex items-center transition-all duration-200 rounded-lg h-10 justify-start px-3 ${
                              isChildActiveItem
                                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                            data-guide={child.key === '/rule-config' ? 'rule-config' : 
                                     child.key === '/policy-center' ? 'policy-center' : 
                                     child.key === '/event-center' ? 'event-center' : 
                                     child.key === '/risk-insight' ? 'risk-insight' : 
                                     child.key.replace('/', '')}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`flex-shrink-0 transition-all duration-200 ${
                                isChildActiveItem ? 'scale-110' : 'scale-100'
                              }`}>
                                {child.icon}
                              </div>
                              <span className="text-sm font-medium">
                                {child.label}
                              </span>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            }

            return null
          })}
        </nav>
      </div>
      
      {/* 主内容区域 */}
      <div className="flex-1 flex flex-col">
        {/* 顶部导航栏 */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            {/* 搜索框 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="搜索功能、用户、事件..." 
                className="w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* 通知 */}
            <Button
              variant="ghost"
              size="sm"
              className="p-2 relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center" style={{fontSize: '10px'}}>3</span>
            </Button>
            
            {/* DLP全链路引导容器 - 不在首页显示 */}
            {location.pathname !== '/' && (
              <div 
                onClick={handleStartDLPGuide}
                className="cursor-pointer hover:opacity-80 transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <Lightbulb className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">DLP全链路引导</div>
                  </div>
                </div>
              </div>
            )}
            
            {/* 用户菜单 */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-2"
              >
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-sm font-medium">安全管理员</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
              
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    个人信息
                  </div>
                  <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center">
                    <Settings className="w-4 h-4 mr-2" />
                    系统设置
                  </div>
                  <hr className="my-1 border-gray-200" />
                  <div className="px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer flex items-center">
                    <Power className="w-4 h-4 mr-2" />
                    退出登录
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>
        
        {/* DLP引导区域 - 页头下方常驻展示 */}
        {isOpen && (
          <div className="bg-white border-b border-gray-200 shadow-sm">
            <Guide
              steps={steps}
              isOpen={isOpen}
              onClose={closeGuide}
              persistent={isPersistent}
              allowSkip={true}
              showProgress={true}
              headerMode={true}
            />
          </div>
        )}
        
        {/* 主内容区域 */}
        <main className="flex-1 overflow-auto bg-gray-50">
          {children}
        </main>
      </div>
      
      {/* 点击外部关闭用户菜单 */}
      {showUserMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowUserMenu(false)}
        />
      )}
      

    </div>
  )
}

export default AppLayout;