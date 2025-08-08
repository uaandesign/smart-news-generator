import React, { useState, useEffect } from 'react'
import {
  Shield,
  File,
  Settings,
  Lightbulb,
  ChevronRight,
  CheckCircle,
  User,
  Monitor,
  Cloud,
  Bell,
  Play,
  Download,
  Link,
  Lock,
  Database,
  Edit,
  Check,
  Loader,
  XCircle,
  Zap,
  BarChart3,
  TrendingUp,
  Activity
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card, Button, Tabs, TabsList, TabsTrigger, TabsContent, Modal } from '../components/ui'
import { useGuide, guideSteps } from '../components/Guide'
import ConfigWizard from './ConfigWizard'


const NewHome: React.FC = () => {
  const navigate = useNavigate()
  const [activeMainTab, setActiveMainTab] = useState('data-security')
  const [activeSecurityTab, setActiveSecurityTab] = useState('dlp')
  const [configWizardVisible, setConfigWizardVisible] = useState(false)
  const { startGuide } = useGuide()

  // 初始化配置进度
  const initProgress = 65

  // 数据防泄漏功能入口
  const dlpEntries = [
    {
      key: 'file-outbound',
      icon: <File style={{ fontSize: '16px' }} />,
      title: '文件外发',
      description: '监控和管控文件外发行为，防止敏感数据泄露',
      videoTitle: '外发文件管控功能演示',
      videoDescription: '了解如何配置和使用文件外发管控功能，有效防止敏感数据通过文件传输泄露。',
      videoCover: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=file%20transfer%20security%20monitoring%20dashboard%20interface%20with%20blue%20gradient%20background&image_size=landscape_16_9',
      onClick: () => navigate('/policy-center')
    },
    {
      key: 'file-landing',
      icon: <Database style={{ fontSize: '16px' }} />,
      title: '文件落盘',
      description: '监控本地文件存储，识别敏感数据落盘风险',
      videoTitle: '文件落盘监控功能演示',
      videoDescription: '学习如何监控本地文件存储，及时发现和处理敏感数据落盘风险。',
      videoCover: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=local%20file%20storage%20monitoring%20system%20interface%20with%20modern%20design&image_size=landscape_16_9',
      onClick: () => navigate('/policy-center')
    },
    {
      key: 'local-security',
      icon: <Lock style={{ fontSize: '16px' }} />,
      title: '本地数据安全',
      description: '保护终端本地数据，防止未授权访问和泄露',
      videoTitle: '本地数据安全防护演示',
      videoDescription: '掌握终端本地数据保护策略，确保数据安全不被未授权访问。',
      videoCover: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=endpoint%20data%20security%20protection%20interface%20with%20shield%20and%20lock%20elements&image_size=landscape_16_9',
      onClick: () => navigate('/policy-center')
    },
    {
      key: 'channel-control',
      icon: <Cloud style={{ fontSize: '16px' }} />,
      title: '通道管控',
      description: '管控数据传输通道，确保数据安全传输',
      videoTitle: '数据传输通道管控演示',
      videoDescription: '了解数据传输通道的安全管控机制，保障数据传输过程的安全性。',
      videoCover: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=data%20transmission%20channel%20control%20network%20security%20interface&image_size=landscape_16_9',
      onClick: () => navigate('/policy-center')
    }
  ]

  // 其他功能入口
  const otherEntries = [
    {
      key: 'figma-integration',
      icon: <Link style={{ fontSize: '16px' }} />,
      title: 'Figma集成',
      description: '与Figma设计工具集成，实现设计资产安全管控',
      videoTitle: 'Figma集成功能演示',
      videoDescription: '了解如何将Figma设计工具与安全管控系统集成，保护设计资产安全。',
      videoCover: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=figma%20integration%20design%20tool%20security%20interface%20with%20creative%20elements&image_size=landscape_16_9',
      onClick: () => navigate('/figma-integration')
    },
    {
      key: 'optimization',
      icon: <Lightbulb style={{ fontSize: '16px' }} />,
      title: '优化建议',
      description: '基于AI分析提供安全配置优化建议',
      videoTitle: 'AI优化建议功能演示',
      videoDescription: '体验AI驱动的安全配置优化建议，提升系统安全防护效果。',
      videoCover: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20optimization%20suggestions%20interface%20with%20lightbulb%20and%20analytics%20charts&image_size=landscape_16_9',
      onClick: () => navigate('/optimization-suggestions')
    },
    {
      key: 'response-center',
      icon: <Bell style={{ fontSize: '16px' }} />,
      title: '响应中心',
      description: '安全事件响应和处理中心',
      videoTitle: '安全响应中心演示',
      videoDescription: '学习如何使用响应中心快速处理安全事件，保障系统安全。',
      videoCover: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=security%20response%20center%20dashboard%20with%20alert%20notifications%20and%20monitoring&image_size=landscape_16_9',
      onClick: () => navigate('/response-center')
    },
    {
      key: 'event-analysis',
      icon: <BarChart3 style={{ fontSize: '16px' }} />,
      title: '事件分析',
      description: '深度分析安全事件，提供详细的安全洞察',
      videoTitle: '安全事件分析演示',
      videoDescription: '掌握安全事件分析工具的使用，深入了解安全威胁和风险。',
      videoCover: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=security%20event%20analysis%20dashboard%20with%20charts%20and%20data%20visualization&image_size=landscape_16_9',
      onClick: () => navigate('/risk-insight')
    }
  ]

  // 智能配置处理函数
  const handleIntelligentConfig = () => {
    setConfigWizardVisible(true)
  }

  const handleConfigWizardClose = () => {
    setConfigWizardVisible(false)
  }




  return (
    <div className="min-h-screen bg-gray-50 p-6" data-guide="welcome">
      {/* 飞连介绍Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-sm p-6 mb-6 border border-blue-100" data-guide="welcome">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield style={{ fontSize: '24px', color: 'white' }} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">飞连数据安全平台</h1>
              <p className="text-gray-600 text-sm">企业级数据防泄漏解决方案，全方位保护您的数据资产安全</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-1"></div>
                  系统运行正常
                </span>
                <span className="text-xs text-gray-500">已保护 2,847 个终端设备</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* 数据统计概览 */}
        <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-blue-200">
          <div className="text-center">
            <div className="text-2xl font-bold mb-1" style={{color: '#0C0D0E'}}>3,245</div>
            <div className="text-sm" style={{color: '#80838A'}}>总成员数</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold mb-1" style={{color: '#0C0D0E'}}>8,567</div>
            <div className="text-sm" style={{color: '#80838A'}}>总资产数</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold mb-1" style={{color: '#0C0D0E'}}>156</div>
            <div className="text-sm" style={{color: '#80838A'}}>软件数</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-pink-700 mb-1">12 | 28</div>
            <div className="text-sm text-pink-600">超级管理员 | 子管理员</div>
          </div>
        </div>
      </div>

      {/* 快捷入口模块 */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">快捷入口</h3>
        <div className="grid grid-cols-5 gap-4">
          <button 
            onClick={() => navigate('/department-members')}
            className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
              <User style={{ fontSize: '16px', color: 'white' }} />
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">部门与成员</span>
          </button>
          
          <button 
            onClick={() => navigate('/terminal-list')}
            className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
              <Monitor style={{ fontSize: '16px', color: 'white' }} />
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">终端列表</span>
          </button>
          
          <button 
            onClick={() => navigate('/dlp-overview')}
            className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
              <BarChart3 style={{ fontSize: '16px', color: 'white' }} />
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">DLP数据概览</span>
          </button>
          
          <button 
            onClick={() => navigate('/corporate-culture')}
            className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
              <Activity style={{ fontSize: '16px', color: 'white' }} />
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">企业文化</span>
          </button>
          
          <button 
            onClick={() => navigate('/log-audit')}
            className="flex flex-col items-center p-4 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-200 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
              <File style={{ fontSize: '16px', color: 'white' }} />
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">日志审计</span>
          </button>
        </div>
      </div>



      {/* 主要功能Tab */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <Tabs 
          value={activeMainTab}
          onValueChange={setActiveMainTab}
          className="w-full"
        >
          <div className="flex border-b border-gray-200 px-6">
            <button
              onClick={() => setActiveMainTab('data-import')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeMainTab === 'data-import' 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Download style={{ fontSize: '12px' }} />
              <span>数据导入</span>
            </button>
            <button
              onClick={() => setActiveMainTab('access')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeMainTab === 'access' 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Link style={{ fontSize: '12px' }} />
              <span>访问接入</span>
            </button>
            <button
              onClick={() => setActiveMainTab('identity-security')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeMainTab === 'identity-security' 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <User style={{ fontSize: '12px' }} />
              <span>身份安全</span>
            </button>
            <button
              onClick={() => setActiveMainTab('endpoint-security')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeMainTab === 'endpoint-security' 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Monitor style={{ fontSize: '12px' }} />
              <span>终端安全</span>
            </button>
            <button
              onClick={() => setActiveMainTab('data-security')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeMainTab === 'data-security' 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Shield style={{ fontSize: '12px' }} />
              <span>数据安全</span>
            </button>
          </div>
          
          <TabsContent value="data-import" className="p-6 text-center text-gray-500">
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings style={{ fontSize: '24px', color: '#9CA3AF' }} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">功能开发中</h3>
              <p className="text-gray-600">数据导入功能正在紧张开发中，敬请期待</p>
            </div>
          </TabsContent>
          
          <TabsContent value="access" className="p-6 text-center text-gray-500">
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings style={{ fontSize: '24px', color: '#9CA3AF' }} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">功能开发中</h3>
              <p className="text-gray-600">访问接入功能正在紧张开发中，敬请期待</p>
            </div>
          </TabsContent>
          
          <TabsContent value="identity-security" className="p-6 text-center text-gray-500">
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings style={{ fontSize: '24px', color: '#9CA3AF' }} />
                </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">功能开发中</h3>
              <p className="text-gray-600">身份安全功能正在紧张开发中，敬请期待</p>
            </div>
          </TabsContent>
          
          <TabsContent value="endpoint-security" className="p-6 text-center text-gray-500">
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">功能开发中</h3>
              <p className="text-gray-600">终端安全功能正在紧张开发中，敬请期待</p>
            </div>
          </TabsContent>
          
          <TabsContent value="data-security" className="p-5">
            {/* 数据安全子Tab */}
            <Tabs 
              value={activeSecurityTab}
              onValueChange={setActiveSecurityTab}
              className="flex gap-6 min-h-96"
            >
              <div className="w-64 space-y-2">
                <button
                  onClick={() => setActiveSecurityTab('dlp')}
                  className={`w-full flex items-start gap-3 p-4 rounded-lg text-left transition-colors ${
                    activeSecurityTab === 'dlp' 
                      ? 'bg-blue-50 border border-blue-200 text-blue-700' 
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Lock style={{ fontSize: '12px', marginTop: '2px' }} />
                  <div>
                    <div className="font-medium">数据防泄漏</div>
                    <div className="text-xs text-gray-500 font-normal">防护敏感数据泄露</div>
                  </div>
                </button>
                <button
                  onClick={() => setActiveSecurityTab('cloud-security')}
                  className={`w-full flex items-start gap-3 p-4 rounded-lg text-left transition-colors ${
                    activeSecurityTab === 'cloud-security' 
                      ? 'bg-blue-50 border border-blue-200 text-blue-700' 
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Cloud style={{ fontSize: '12px', marginTop: '2px' }} />
                  <div>
                    <div className="font-medium">云安全管控</div>
                    <div className="text-xs text-gray-500 font-normal">云端安全防护</div>
                  </div>
                </button>
                <button
                  onClick={() => setActiveSecurityTab('workflow')}
                  className={`w-full flex items-start gap-3 p-4 rounded-lg text-left transition-colors ${
                    activeSecurityTab === 'workflow' 
                      ? 'bg-blue-50 border border-blue-200 text-blue-700' 
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Settings style={{ fontSize: '12px', marginTop: '2px' }} />
                  <div>
                    <div className="font-medium">工作流</div>
                    <div className="text-xs text-gray-500 font-normal">自动化流程管理</div>
                  </div>
                </button>
              </div>
              
              <TabsContent value="dlp" className="flex-1">
                  <div className="p-8 bg-transparent min-h-full">
                    {/* 头部区域 */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6">
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
                            <Lock style={{ fontSize: '16px', color: 'white' }} />
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800">
                            数据防泄漏
                          </h4>
                        </div>
                        <Button 
                          onClick={handleIntelligentConfig}
                          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        >
                          <Lightbulb style={{ fontSize: '12px', marginRight: '8px' }} />
                          智能配置
                        </Button>
                      </div>
                      <p className="text-gray-600 leading-relaxed mt-1">
                        基于先进的机器学习算法和内容识别技术，实时监控和防护企业敏感数据泄露。
                        支持文件外发管控、终端数据保护、网络传输加密等多维度防护策略，
                        确保企业核心数据资产的安全性和合规性。
                      </p>
                    </div>
                    
                    {/* 功能演示Tab */}
                    <Tabs 
                      defaultValue={dlpEntries[0]?.key}
                      className="mt-6 mb-6"
                    >
                      <div className="flex border-b border-gray-200 mb-6">
                        {dlpEntries.map((entry) => (
                          <button
                            key={entry.key}
                            className="flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                          >
                            {entry.icon}
                            <span>{entry.title}</span>
                          </button>
                        ))}
                      </div>
                      
                      {dlpEntries.map((entry) => (
                        <TabsContent key={entry.key} value={entry.key} className="p-8">
                          <div className="grid grid-cols-3 gap-6">
                            <div className="col-span-2">
                              <div className="mb-5">
                                <h5 className="text-base font-semibold text-gray-900 mb-3">
                                  {entry.title}
                                </h5>
                                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                  {entry.description}
                                </p>
                              </div>
                              
                              <div className="mb-5">
                                <h6 className="text-sm font-semibold text-gray-900 mb-2">
                                  视频简介
                                </h6>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                  {entry.videoDescription}
                                </p>
                              </div>
                              
                              <div className="relative">
                                <Button 
                                  onClick={entry.onClick}
                                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 px-6 py-2 rounded-lg flex items-center gap-2 shadow-md hover:shadow-lg transition-all duration-200"
                                >
                                  <ChevronRight style={{ fontSize: '12px', marginRight: '8px' }} />
                                  进入功能
                                </Button>
                              </div>
                            </div>
                            
                            <div className="col-span-1">
                              <div className="relative rounded-lg overflow-hidden shadow-lg">
                                <img 
                                  src={entry.videoCover}
                                  alt={entry.videoTitle}
                                  className="w-full h-48 object-cover"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                                  <div className="w-15 h-15 rounded-full bg-white bg-opacity-90 flex items-center justify-center shadow-lg">
                                    <Play style={{ fontSize: '16px', color: '#3B82F6', marginLeft: '4px' }} />
                                  </div>
                                </div>
                              </div>
                              <p className="text-sm text-gray-900 font-medium text-center mt-3">
                                {entry.videoTitle}
                              </p>
                            </div>
                          </div>
                        </TabsContent>
                      ))}
                    </Tabs>
                  </div>
                </TabsContent>
                
                <TabsContent value="cloud-security" className="p-5">
                  <div className="bg-gray-50 rounded-lg p-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Settings className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">功能开发中</h3>
                    <p className="text-gray-600">云安全管控功能正在紧张开发中，敬请期待</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="workflow" className="p-6">
                  <div className="bg-gray-50 rounded-lg p-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Settings className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">功能开发中</h3>
                    <p className="text-gray-600">工作流功能正在紧张开发中，敬请期待</p>
                  </div>
                </TabsContent>
              </Tabs>
            </TabsContent>
          </Tabs>
        </div>

        {/* 其他功能入口 */}
        <div className="bg-white rounded-lg shadow-sm mb-6">

        </div>

        {/* 引导功能按钮 */}


        {/* 智能配置弹窗 */}
        <ConfigWizard 
          visible={configWizardVisible}
          onClose={handleConfigWizardClose}
        />
      </div>
     )
   }

export default NewHome