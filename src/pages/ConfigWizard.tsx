import React, { useState, useEffect } from 'react'
import { Modal, Button, Card, Input, Select } from '../components/ui'
import { Check, ChevronRight, Lightbulb, Upload, Info, Loader } from 'lucide-react'

interface ConfigWizardProps {
  visible: boolean
  onClose: () => void
}

const ConfigWizard: React.FC<ConfigWizardProps> = ({ visible, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [accessVerified, setAccessVerified] = useState(false)
  const [securityAssessmentLoading, setSecurityAssessmentLoading] = useState(false)
  const [securityAssessmentComplete, setSecurityAssessmentComplete] = useState(false)
  const [showAssessmentCard, setShowAssessmentCard] = useState(true)
  const [bestPracticesLoading, setBestPracticesLoading] = useState(false)
  const [bestPracticesComplete, setBestPracticesComplete] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [formData, setFormData] = useState({
    industry: '',
    companySize: ''
  })
  
  const [configModules, setConfigModules] = useState({
    fileOutbound: { loading: false, completed: false },
    fileLanding: { loading: false, completed: false },
    localSecurity: { loading: false, completed: false },

  })
  
  // 文件外发管控相关状态
  const [ruleTemplateType, setRuleTemplateType] = useState('builtin')
  const [enterpriseInfo, setEnterpriseInfo] = useState('')
  const [aiAnalysisEnabled, setAiAnalysisEnabled] = useState(false)

  const industryOptions = [
    { value: 'finance', label: '金融行业' },
    { value: 'education', label: '教育行业' },
    { value: 'healthcare', label: '医疗健康' },
    { value: 'government', label: '政府机构' },
    { value: 'manufacturing', label: '制造业' },
    { value: 'internet', label: '互联网行业' }
  ]

  const companySizeOptions = [
    { value: 'small', label: '小型企业（50人以下）' },
    { value: 'medium', label: '中型企业（50-500人）' },
    { value: 'large', label: '大型企业（500人以上）' }
  ]

  // 模拟验证过程
  useEffect(() => {
    if (visible && currentStep === 0) {
      const timer = setTimeout(() => {
        setAccessVerified(true)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [visible, currentStep])

  // 自动开始安全评估
  useEffect(() => {
    if (currentStep === 2 && !securityAssessmentLoading && !securityAssessmentComplete) {
      startSecurityAssessment()
    }
  }, [currentStep, securityAssessmentLoading, securityAssessmentComplete])
  
  // 当AI智能分析启用且文件外发管控完成后，自动开始其他模块配置
  useEffect(() => {
    if (aiAnalysisEnabled && configModules.fileOutbound.completed && !bestPracticesLoading && !bestPracticesComplete) {
      startBestPracticesConfiguration()
    }
  }, [aiAnalysisEnabled, configModules.fileOutbound.completed, bestPracticesLoading, bestPracticesComplete])

  // 第四步进入时自动播放碎纸花特效
  useEffect(() => {
    if (currentStep === 3) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 5000)
    }
  }, [currentStep])

  // 开始安全评估
  const startSecurityAssessment = () => {
    setSecurityAssessmentLoading(true)
    setTimeout(() => {
      setSecurityAssessmentLoading(false)
      setSecurityAssessmentComplete(true)
      // 安全评估完成后自动收起评估卡片并开始最佳实践配置
      setTimeout(() => {
        setShowAssessmentCard(false)
        startBestPracticesConfiguration()
      }, 1000)
    }, 3000)
  }

  // 开始最佳实践配置
  const startBestPracticesConfiguration = () => {
    setBestPracticesLoading(true)
    
    // 依次配置各个模块（跳过fileOutbound，因为它已经在AI分析启用时配置了）
    const modules = ['fileLanding', 'localSecurity']
    
    modules.forEach((module, index) => {
      setTimeout(() => {
        setConfigModules(prev => ({
          ...prev,
          [module]: { loading: true, completed: false }
        }))
        
        setTimeout(() => {
          setConfigModules(prev => ({
            ...prev,
            [module]: { loading: false, completed: true }
          }))
          
          // 如果是最后一个模块，标记配置完成
          if (index === modules.length - 1) {
            setTimeout(() => {
              setBestPracticesLoading(false)
              setBestPracticesComplete(true)
            }, 500)
          }
        }, 2000)
      }, index * 2500)
    })
  }

  // 完成配置
  const completeConfiguration = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  // 碎纸花特效组件
  const ConfettiEffect = () => {
    const confettiPieces = Array.from({ length: 50 }, (_, i) => {
      const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff']
      const randomColor = colors[Math.floor(Math.random() * colors.length)]
      const randomX = Math.random() * 100
      const randomDelay = Math.random() * 3
      const randomDuration = Math.random() * 3 + 2

      return (
        <div
          key={i}
          className="confetti-piece"
          style={{
            position: 'absolute',
            width: Math.random() * 10 + 5 + 'px',
            height: Math.random() * 10 + 5 + 'px',
            backgroundColor: randomColor,
            left: randomX + '%',
            top: '-10px',
            animation: `confetti-fall ${randomDuration}s ${randomDelay}s ease-out forwards`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      )
    })

    return (
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 }}>
        <style>{`
          @keyframes confetti-fall {
            0% {
              transform: translateY(-10px) rotate(0deg);
              opacity: 1;
            }
            100% {
              transform: translateY(100vh) rotate(720deg);
              opacity: 0;
            }
          }
          .confetti-piece {
            border-radius: 2px;
          }
        `}</style>
        {confettiPieces}
      </div>
    )
  }

  // 渲染步骤内容
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        // 第一步：企业人员和设备接入验证
        if (!accessVerified) {
          return (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <h4 style={{ color: '#1d2129', marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>
                验证企业人员、设备是否接入飞连
              </h4>
              <div style={{ marginBottom: '40px' }}>
                <Loader className="w-10 h-10 animate-spin mx-auto text-blue-500" />
              </div>
            </div>
          )
        }
        return (
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ color: '#1d2129', marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>
              验证企业人员、设备是否接入飞连
            </h4>
            
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: '#e8f5e8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px'
            }}>
              <Check className="w-10 h-10 text-green-600" />
            </div>
            
            <h5 style={{ color: '#1d2129', marginBottom: '8px', fontSize: '16px', fontWeight: '600' }}>
              验证成功
            </h5>
            <p style={{ display: 'block', marginBottom: '32px', fontSize: '14px', color: '#6b7280' }}>
              企业人员和设备已成功接入飞连系统
            </p>
            
            <div style={{ textAlign: 'left', maxWidth: '400px', margin: '0 auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                <Check className="w-4 h-4 text-green-600 mr-2" />
                <span style={{ fontSize: '14px' }}>已检测到 156 名企业员工</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                <Check className="w-4 h-4 text-green-600 mr-2" />
                <span style={{ fontSize: '14px' }}>已连接 234 台终端设备</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <Check className="w-4 h-4 text-green-600 mr-2" />
                <span style={{ fontSize: '14px' }}>网络访问权限正常</span>
              </div>
            </div>
          </div>
        )

      case 1:
        // 第二步：企业基本信息配置
        return (
          <div>
            <h4 style={{ color: '#1d2129', marginBottom: '32px', fontSize: '18px', fontWeight: '600' }}>
              配置企业基本信息
            </h4>
            
            <div style={{ maxWidth: '500px' }}>
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  行业类型 <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <Select 
                   placeholder="请选择行业类型"
                   value={formData.industry}
                   onChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}
                   options={industryOptions}
                 />
              </div>
              
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                  企业规模 <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <Select 
                   placeholder="请选择企业规模"
                   value={formData.companySize}
                   onChange={(value) => setFormData(prev => ({ ...prev, companySize: value }))}
                   options={companySizeOptions}
                 />
              </div>
            </div>
          </div>
        )

      case 2:
        // 第三步：企业安全评估
        if (securityAssessmentLoading) {
          return (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <h4 style={{ color: '#1d2129', marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>
                企业安全评估
              </h4>
              <div style={{ marginBottom: '40px' }}>
                <Loader className="w-10 h-10 animate-spin mx-auto text-blue-500" />
              </div>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>
                正在分析企业安全风险，评估数据保护需求...
              </p>
            </div>
          )
        }
        

        
        return (
          <div>
            {/* 安全评估卡片 */}
            {showAssessmentCard && securityAssessmentComplete && (
              <div style={{ marginBottom: '24px' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                  <h4 style={{ color: '#1d2129', marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>
                    企业安全评估
                  </h4>
                  
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: '#e8f5e8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px'
                  }}>
                    <Check className="w-10 h-10 text-green-600" />
                  </div>
                  
                  <h5 style={{ color: '#1d2129', marginBottom: '8px', fontSize: '16px', fontWeight: '600' }}>
                    安全评估完成
                  </h5>
                  <p style={{ display: 'block', marginBottom: '32px', fontSize: '14px', color: '#6b7280' }}>
                    已为您生成行业最佳实践策略配置
                  </p>
                  
                  <span style={{ color: '#165dff', fontSize: '14px' }}>
                    正在为您生成最佳实践配置...
                  </span>
                </div>
              </div>
            )}
            
            {/* 最佳实践策略配置 */}
            {(!showAssessmentCard || bestPracticesLoading || bestPracticesComplete) && (
              <div style={{ 
                marginTop: showAssessmentCard ? '0' : '24px',
                transition: 'all 0.3s ease'
              }}>
                <h4 style={{ color: '#1d2129', marginBottom: '24px', fontSize: '18px', fontWeight: '600' }}>
                  行业最佳实践策略配置
                </h4>
                
                <div style={{ 
                  background: '#f7f8fa', 
                  borderRadius: '8px', 
                  padding: '32px',
                  minHeight: showAssessmentCard ? 'auto' : '400px'
                }}>
                  {/* 文件外发管控 */}
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                      {configModules.fileOutbound.loading ? (
                        <Loader className="w-4 h-4 animate-spin mr-2" />
                      ) : configModules.fileOutbound.completed ? (
                        <Check className="w-4 h-4 text-green-600 mr-2" />
                      ) : (
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #e5e6eb', marginRight: '8px' }} />
                      )}
                      <span style={{ fontSize: '16px', fontWeight: 500 }}>文件外发管控</span>
                    </div>
                    <p style={{ fontSize: '14px', marginLeft: '24px', color: '#6b7280' }}>
                      {configModules.fileOutbound.loading ? '正在配置文件外发审计策略...' : 
                       configModules.fileOutbound.completed ? '已配置文件外发审计策略，启用AI智能分析' : 
                       aiAnalysisEnabled ? '规则模板已配置，AI智能分析已启用' : '部署内置初始化文件外发审计策略'}
                    </p>
                    
                    {/* 展开的配置内容 */}
                    {!configModules.fileOutbound.completed && (
                      <div style={{ 
                        marginTop: '16px', 
                        marginLeft: '24px',
                        padding: '20px',
                        background: '#fff',
                        border: '1px solid #e5e6eb',
                        borderRadius: '8px'
                      }}>
                        <div style={{ marginBottom: '20px' }}>
                          <span style={{ fontSize: '16px', fontWeight: 500, marginBottom: '16px', display: 'block' }}>
                            开启数据防泄漏 AI 智能分析
                          </span>
                        </div>
                        
                        <div style={{ marginBottom: '24px' }}>
                          <span style={{ color: '#ff4d4f', marginRight: '4px' }}>*</span>
                          <span style={{ fontWeight: 500 }}>企业分类分级标准</span>
                        </div>
                        
                        <div style={{ marginBottom: '24px' }}>
                          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '12px', cursor: 'pointer' }}>
                            <input 
                              type="radio" 
                              name="ruleTemplateType" 
                              value="builtin"
                              checked={ruleTemplateType === 'builtin'}
                              onChange={(e) => setRuleTemplateType(e.target.value)}
                              style={{ marginRight: '8px' }}
                            />
                            <span>内置数据分类分级模版</span>
                          </label>
                          <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                            <input 
                              type="radio" 
                              name="ruleTemplateType" 
                              value="custom"
                              checked={ruleTemplateType === 'custom'}
                              onChange={(e) => setRuleTemplateType(e.target.value)}
                              style={{ marginRight: '8px' }}
                            />
                            <span>自定义模版</span>
                          </label>
                        </div>
                        
                        {ruleTemplateType === 'builtin' && (
                          <select 
                            style={{ width: '100%', marginBottom: '24px', padding: '8px', border: '1px solid #d9d9d9', borderRadius: '4px' }}
                            defaultValue="internet"
                          >
                            <option value="internet">互联网行业数据分类分级模版</option>
                            <option value="finance">金融行业数据分类分级模版</option>
                            <option value="education">教育行业数据分类分级模版</option>
                          </select>
                        )}
                        
                        {ruleTemplateType === 'custom' && (
                          <div style={{ 
                            border: '2px dashed #d9d9d9', 
                            borderRadius: '4px', 
                            padding: '20px', 
                            textAlign: 'center', 
                            marginBottom: '24px',
                            cursor: 'pointer'
                          }}>
                            <Upload className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                            <div>点击或拖拽文件到此区域上传</div>
                            <p style={{ fontSize: '12px', color: '#6b7280', margin: '4px 0 0 0' }}>支持 .xlsx, .xls, .csv 格式</p>
                          </div>
                        )}
                        
                        <div style={{ marginBottom: '16px' }}>
                          <span style={{ color: '#ff4d4f', marginRight: '4px' }}>*</span>
                          <span style={{ fontWeight: 500 }}>企业信息</span>
                          <Info style={{ marginLeft: '4px', color: '#86909c', width: '16px', height: '16px', display: 'inline-block' }} />
                        </div>
                        
                        <div style={{ marginBottom: '20px' }}>
                          <textarea
                            placeholder={`举例：
1.企业介绍：字节跳动（ByteDance）XXXXXX
2.核心业务介绍：一抖音（douyin）/tiktok：短视频分享、XXXXXXX
3.企业内部邮箱后缀：@bytedance.com、XXXX
4.企业内部域名：bytedance.com、XXXXXX
5.企内部办公工具：飞书、XXXXXX
6.企业发票抬头：北京字跳网络技术有限公司、XXXXX`}
                            value={enterpriseInfo}
                            onChange={(e) => setEnterpriseInfo(e.target.value)}
                            rows={8}
                            maxLength={1000}
                            style={{ 
                              width: '100%', 
                              padding: '8px', 
                              border: '1px solid #d9d9d9', 
                              borderRadius: '4px',
                              resize: 'vertical',
                              fontFamily: 'inherit'
                            }}
                          />
                          <div style={{ textAlign: 'right', fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                            {enterpriseInfo.length}/1000
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                           <Button 
                             variant="outline"
                             onClick={() => {
                             setEnterpriseInfo('')
                             setRuleTemplateType('builtin')
                           }}>
                             取消
                           </Button>
                           <Button 
                             variant="primary" 
                             disabled={!enterpriseInfo.trim()}
                             onClick={() => {
                               setAiAnalysisEnabled(true)
                               // 启动文件外发管控配置
                               setConfigModules(prev => ({
                                 ...prev,
                                 fileOutbound: { loading: true, completed: false }
                               }))
                               setTimeout(() => {
                                 setConfigModules(prev => ({
                                   ...prev,
                                   fileOutbound: { loading: false, completed: true }
                                 }))
                               }, 2000)
                             }}
                           >
                             确定
                           </Button>
                         </div>
                      </div>
                    )}
                  </div>
                  
                  {/* 文件落盘监控 */}
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                      {configModules.fileLanding.loading ? (
                        <Loader className="w-4 h-4 animate-spin mr-2" />
                      ) : configModules.fileLanding.completed ? (
                        <Check className="w-4 h-4 text-green-600 mr-2" />
                      ) : (
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #e5e6eb', marginRight: '8px' }} />
                      )}
                      <span style={{ fontSize: '16px', fontWeight: 500 }}>文件落盘监控</span>
                    </div>
                    <p style={{ fontSize: '14px', marginLeft: '24px', color: '#6b7280' }}>
                      {configModules.fileLanding.loading ? '正在部署敏感文件落盘检测规则...' : 
                       configModules.fileLanding.completed ? '已部署敏感文件落盘检测规则' : '待配置'}
                    </p>
                  </div>
                  
                  {/* 本地数据安全 */}
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                      {configModules.localSecurity.loading ? (
                        <Loader className="w-4 h-4 animate-spin mr-2" />
                      ) : configModules.localSecurity.completed ? (
                        <Check className="w-4 h-4 text-green-600 mr-2" />
                      ) : (
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #e5e6eb', marginRight: '8px' }} />
                      )}
                      <span style={{ fontSize: '16px', fontWeight: 500 }}>本地数据安全</span>
                    </div>
                    <p style={{ fontSize: '14px', marginLeft: '24px', color: '#6b7280' }}>
                      {configModules.localSecurity.loading ? '正在启用终端数据加密和访问控制...' : 
                       configModules.localSecurity.completed ? '已启用终端数据加密和访问控制' : '待配置'}
                    </p>
                  </div>
                  

                  
                  {bestPracticesComplete && (
                    <div style={{
                      background: '#e8f4ff',
                      borderRadius: '8px',
                      padding: '16px',
                      marginTop: '24px',
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      <Lightbulb className="w-4 h-4 text-blue-600 mr-2" />
                      <div>
                        <span style={{ fontSize: '14px', fontWeight: 500, color: '#165dff' }}>配置完成</span>
                        <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
                          基于{formData.industry === 'finance' ? '金融' : '行业'}最佳实践，已为您的{formData.companySize === 'small' ? '小型' : ''}企业完成智能配置
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )

      case 3:
        // 第四步：智能配置完成
        return (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px 0',
            position: 'relative',
            minHeight: '400px'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 32px',
              position: 'relative',
              boxShadow: '0 8px 32px rgba(82, 196, 26, 0.3)',
              animation: 'pulse 2s infinite'
            }}>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Check className="w-12 h-12 text-white" strokeWidth={3} />
              </div>
              <style>{`
                @keyframes pulse {
                  0% {
                    transform: scale(1);
                    box-shadow: 0 8px 32px rgba(82, 196, 26, 0.3);
                  }
                  50% {
                    transform: scale(1.05);
                    box-shadow: 0 12px 40px rgba(82, 196, 26, 0.4);
                  }
                  100% {
                    transform: scale(1);
                    box-shadow: 0 8px 32px rgba(82, 196, 26, 0.3);
                  }
                }
              `}</style>
            </div>
            
            <h3 style={{ color: '#1d2129', marginBottom: '8px', fontSize: '24px', fontWeight: '600' }}>
              🎉 智能配置完成！
            </h3>
            <p style={{ display: 'block', marginBottom: '32px', fontSize: '16px', color: '#6b7280' }}>
              恭喜您！飞连数据防泄漏系统已成功配置完成
            </p>
            
            <div style={{ marginBottom: '40px' }}>
              <h6 style={{ color: '#1d2129', marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>配置摘要：</h6>
              <div style={{ textAlign: 'left', maxWidth: '400px', margin: '0 auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <Check className="w-4 h-4 text-green-600 mr-2" />
                  <span style={{ fontSize: '14px' }}>企业人员设备验证：已完成</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <Check className="w-4 h-4 text-green-600 mr-2" />
                  <span style={{ fontSize: '14px' }}>企业信息配置：已完成</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <Check className="w-4 h-4 text-green-600 mr-2" />
                  <span style={{ fontSize: '14px' }}>安全评估：已完成</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Check className="w-4 h-4 text-green-600 mr-2" />
                  <span style={{ fontSize: '14px' }}>最佳实践策略：已部署</span>
                </div>
              </div>
            </div>
            

          </div>
        )

      default:
        return null
    }
  }

  // 判断是否可以进入下一步
  const canNext = () => {
    switch (currentStep) {
      case 0:
        return accessVerified
      case 1:
        return formData.industry && formData.companySize
      case 2:
        return bestPracticesComplete
      default:
        return true
    }
  }

  // 下一步处理
  const handleNext = () => {
    if (currentStep === 2 && !securityAssessmentComplete) {
      startSecurityAssessment()
      return
    }
    
    if (currentStep === 3) {
      completeConfiguration()
      return
    }
    
    setCurrentStep(currentStep + 1)
  }

  // 上一步处理
  const handlePrev = () => {
    setCurrentStep(currentStep - 1)
  }

  return (
    <>
      {showConfetti && <ConfettiEffect />}
      <Modal
        title="数据保护方案-智能配置"
        open={visible}
        onClose={onClose}
        footer={
           <div style={{
             padding: '16px 32px',
             background: '#fff',
             display: 'flex',
             justifyContent: 'flex-end',
             alignItems: 'center',
             gap: '12px'
           }}>
             <Button onClick={onClose} variant="secondary">
               取消
             </Button>
             
             {currentStep > 1 && (
               <Button onClick={handlePrev} variant="secondary">
                 上一步
               </Button>
             )}
             
             {currentStep < 3 && (
               <Button 
                 variant="primary" 
                 onClick={handleNext}
                 disabled={!canNext}
               >
                 下一步
                 <ChevronRight className="w-3 h-3 ml-1" />
               </Button>
             )}
             
             {currentStep === 3 && (
               <Button 
                 variant="primary" 
                 onClick={onClose}
               >
                 完成
               </Button>
             )}
           </div>
         }
        className="w-[800px] max-h-[680px] flex flex-col"
         maskClosable={false}
      >
        <>
          {/* 进度步骤 */}
          <div style={{ 
            padding: '24px 32px 20px', 
            borderBottom: '1px solid #f2f3f5',
            background: '#fafbfc'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
              {/* 连接线 */}
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                right: '12px',
                height: '2px',
                backgroundColor: '#f2f3f5',
                zIndex: 1
              }} />
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                width: `${(currentStep / 3) * 100}%`,
                height: '2px',
                backgroundColor: '#165dff',
                zIndex: 2,
                transition: 'width 0.3s ease'
              }} />
              
              {[
                { num: 1, title: '企业人员设备验证', active: currentStep >= 0, completed: currentStep > 0 },
                { num: 2, title: '企业基本信息配置', active: currentStep >= 1, completed: currentStep > 1 },
                { num: 3, title: '企业安全评估', active: currentStep >= 2, completed: currentStep > 2 },
                { num: 4, title: '智能配置完成', active: currentStep >= 3, completed: false }
              ].map((step, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center',
                  position: 'relative',
                  zIndex: 3,
                  flex: 1
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: step.completed ? '#00b42a' : (step.active ? '#165dff' : '#fff'),
                    border: step.completed ? 'none' : (step.active ? '2px solid #165dff' : '2px solid #e5e6eb'),
                    color: step.completed ? '#fff' : (step.active ? '#fff' : '#86909c'),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 500,
                    marginBottom: '8px'
                  }}>
                    {step.completed ? <Check className="w-3.5 h-3.5" /> : step.num}
                  </div>
                  <span style={{ 
                    fontSize: '12px', 
                    color: step.active ? '#1d2129' : '#86909c',
                    textAlign: 'center',
                    lineHeight: '16px'
                  }}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 内容区域 */}
          <div style={{ 
            flex: 1,
            padding: '32px',
            minHeight: '400px',
            maxHeight: '480px',
            overflowY: 'auto'
          }}>
            {renderStepContent()}
          </div>


        </>
      </Modal>
    </>
  )
}

export default ConfigWizard