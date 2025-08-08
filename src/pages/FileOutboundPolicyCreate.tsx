import React, { useState } from 'react'
import { Card, Steps, Form, Input, Slider, Transfer, Drawer, Button, Tag, Radio, Checkbox, Tabs, Typography, Grid, Message, Notification, Tree, Space, Select, Divider } from '@arco-design/web-react'
import { Plus, Lightbulb, Bot, Shield, Check, AlertTriangle, ChevronLeft, ChevronRight, File, ArrowLeft, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const { Title, Text } = Typography
const { Option } = Select

interface PolicyConfig {
  template: string
  name: string
  description: string
  priority: number
  channels: {
    external: string[]
    desktop: string[]
    web: string[]
    clipboard: string[]
  }
  outboundContent: string[]
  disposalAction: string
  notificationOptions: {
    email: boolean
    sms: boolean
    popup: boolean
  }
  scope: {
    employees: string[]
    devices: string[]
    exclusions: string[]
  }
}

const FileOutboundPolicyCreate: React.FC = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [sensitiveDataDrawerVisible, setSensitiveDataDrawerVisible] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState('standard')
  const [showTemplateSelector, setShowTemplateSelector] = useState(false)
  const [selectedSensitiveRules, setSelectedSensitiveRules] = useState<string[]>([])
  
  // 策略配置数据
  const [policyConfig, setPolicyConfig] = useState<PolicyConfig>({
    template: 'standard',
    name: '',
    description: '',
    priority: 50,
    channels: {
      external: [],
      desktop: [],
      web: [],
      clipboard: []
    },
    outboundContent: [],
    disposalAction: 'audit',
    notificationOptions: {
      email: false,
      sms: false,
      popup: true
    },
    scope: {
      employees: [],
      devices: [],
      exclusions: []
    }
  })

  // 策略模板数据
  const policyTemplates = [
    {
      id: 'standard',
      name: '标准外发策略',
      description: '适用于一般文件外发场景的标准策略模板',
      icon: '🛡️',
      config: {
        priority: 50,
        disposalAction: 'audit',
        channels: { external: ['usb', 'email'], desktop: ['qq', 'wechat'], web: ['browser'], clipboard: [] }
      }
    },
    {
      id: 'strict',
      name: '严格管控策略',
      description: '适用于高敏感数据的严格管控策略模板',
      icon: '🔒',
      config: {
        priority: 90,
        disposalAction: 'block',
        channels: { external: [], desktop: [], web: [], clipboard: [] }
      }
    },
    {
      id: 'flexible',
      name: '灵活审计策略',
      description: '适用于需要灵活管控的审计策略模板',
      icon: '⚖️',
      config: {
        priority: 30,
        disposalAction: 'release',
        channels: { external: ['usb', 'email', 'cloud'], desktop: ['qq', 'wechat', 'dingtalk'], web: ['browser', 'webmail'], clipboard: ['copy', 'paste'] }
      }
    }
  ]

  // 生成大量Mock数据 - 外设设备
  const generateExternalDevices = () => {
    const devices = [
      { key: 'usb', title: 'USB存储设备', icon: '💾' },
      { key: 'email', title: '邮件客户端', icon: '📧' },
      { key: 'cloud', title: '云存储服务', icon: '☁️' },
      { key: 'ftp', title: 'FTP传输', icon: '📁' },
      { key: 'network', title: '网络共享', icon: '🌐' },
      { key: 'bluetooth', title: '蓝牙设备', icon: '📶' },
      { key: 'wifi', title: 'WiFi热点', icon: '📡' },
      { key: 'printer', title: '打印机', icon: '🖨️' },
      { key: 'scanner', title: '扫描仪', icon: '📄' },
      { key: 'camera', title: '摄像头', icon: '📷' },
      { key: 'mobile', title: '移动设备', icon: '📱' },
      { key: 'cd_dvd', title: 'CD/DVD光驱', icon: '💿' },
      { key: 'serial', title: '串口设备', icon: '🔌' },
      { key: 'parallel', title: '并口设备', icon: '🖇️' },
      { key: 'infrared', title: '红外设备', icon: '📡' }
    ]
    return devices.map(device => ({
      key: device.key,
      value: device.key,
      title: device.title,
      icon: device.icon
    }))
  }

  // 生成大量Mock数据 - 桌面软件（100个）
  const generateDesktopSoftware = () => {
    const categories = {
      '即时通讯': ['QQ', '微信', '钉钉', '飞书', 'Telegram', 'Discord', 'Slack', 'Microsoft Teams', 'Skype', 'WhatsApp', 'Line', 'WeChat Work', 'Lark', 'Zoom', 'Tencent Meeting'],
      '办公软件': ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'WPS Office', 'LibreOffice', 'Adobe Acrobat', 'Notepad++', 'Sublime Text', 'Visual Studio Code', 'Atom', 'Typora', 'Notion', 'Obsidian', 'OneNote', 'Evernote'],
      '开发工具': ['Visual Studio', 'IntelliJ IDEA', 'Eclipse', 'PyCharm', 'WebStorm', 'Android Studio', 'Xcode', 'Git', 'GitHub Desktop', 'SourceTree', 'Postman', 'Docker Desktop', 'VMware', 'VirtualBox', 'Navicat'],
      '设计软件': ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects', 'Adobe Premiere Pro', 'Figma', 'Sketch', 'Canva', 'GIMP', 'Blender', 'AutoCAD', 'SolidWorks', 'SketchUp', 'Cinema 4D', 'Maya', 'CorelDRAW'],
      '浏览器': ['Google Chrome', 'Mozilla Firefox', 'Microsoft Edge', 'Safari', 'Opera', 'Brave', 'Vivaldi', 'UC Browser', '360浏览器', 'QQ浏览器', '搜狗浏览器', 'Tor Browser', 'Internet Explorer', 'Chromium', 'Yandex Browser'],
      '媒体播放': ['VLC Media Player', 'PotPlayer', 'KMPlayer', 'Windows Media Player', 'iTunes', 'Spotify', 'QQ音乐', '网易云音乐', '酷狗音乐', 'Foobar2000', 'AIMP', 'MusicBee', 'Winamp', 'GOM Player', 'Media Player Classic'],
      '系统工具': ['7-Zip', 'WinRAR', 'CCleaner', 'Malwarebytes', '360安全卫士', '腾讯电脑管家', 'Advanced SystemCare', 'Wise Care 365', 'Glary Utilities', 'Process Monitor', 'Wireshark', 'CPU-Z', 'GPU-Z', 'HWiNFO', 'Speccy']
    }
    
    const software = []
    let index = 0
    for (const [category, apps] of Object.entries(categories)) {
      apps.forEach(app => {
        software.push({
          key: `desktop_${index}`,
          value: `desktop_${index}`,
          title: app,
          category: category
        })
        index++
      })
    }
    return software.slice(0, 100)
  }

  // 生成大量Mock数据 - Web应用（100个）
  const generateWebApplications = () => {
    const categories = {
      '社交媒体': ['Facebook', 'Twitter', 'Instagram', 'LinkedIn', 'TikTok', '微博', '知乎', '小红书', 'B站', 'YouTube', 'Pinterest', 'Reddit', 'Snapchat', 'Tumblr', 'Clubhouse'],
      '办公协作': ['Google Workspace', 'Microsoft 365', 'Notion', 'Trello', 'Asana', 'Monday.com', 'Slack Web', 'Zoom Web', 'Miro', 'Figma Web', 'Canva Web', 'Dropbox', 'OneDrive', 'Google Drive', 'Box'],
      '开发平台': ['GitHub', 'GitLab', 'Bitbucket', 'Stack Overflow', 'CodePen', 'JSFiddle', 'Repl.it', 'Glitch', 'Heroku', 'Vercel', 'Netlify', 'AWS Console', 'Azure Portal', 'Google Cloud Console', 'DigitalOcean'],
      '电商购物': ['淘宝', '天猫', '京东', '拼多多', 'Amazon', 'eBay', 'AliExpress', '苏宁易购', '唯品会', '当当网', '亚马逊中国', 'Shopify', 'Etsy', 'Wish', 'Mercari'],
      '在线教育': ['腾讯课堂', '网易云课堂', 'Coursera', 'edX', 'Udemy', 'Khan Academy', 'Codecademy', 'Pluralsight', 'LinkedIn Learning', 'Skillshare', '慕课网', '极客时间', '得到', '喜马拉雅', '学而思网校'],
      '娱乐媒体': ['Netflix', 'YouTube', '爱奇艺', '腾讯视频', '优酷', 'Hulu', 'Disney+', 'Amazon Prime Video', 'Twitch', 'Spotify Web', 'Apple Music Web', 'SoundCloud', 'Pandora', 'Deezer', 'Tidal'],
      '新闻资讯': ['今日头条', '腾讯新闻', '新浪新闻', '搜狐新闻', 'BBC News', 'CNN', 'Reuters', 'The New York Times', 'The Guardian', 'Wall Street Journal', 'Forbes', 'TechCrunch', 'Ars Technica', 'Wired', 'The Verge']
    }
    
    const webApps = []
    let index = 0
    for (const [category, apps] of Object.entries(categories)) {
      apps.forEach(app => {
        webApps.push({
          key: `web_${index}`,
          value: `web_${index}`,
          title: app,
          category: category
        })
        index++
      })
    }
    return webApps.slice(0, 100)
  }

  // 敏感数据规则树状结构
  const sensitiveDataTreeData = [
    {
      title: '个人信息',
      key: 'personal',
      children: [
        { title: '身份证号码', key: 'id_card', type: '正则表达式', pattern: '\\d{15}|\\d{18}' },
        { title: '手机号码', key: 'phone', type: '正则表达式', pattern: '1[3-9]\\d{9}' },
        { title: '邮箱地址', key: 'email', type: '正则表达式', pattern: '[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}' },
        { title: '护照号码', key: 'passport', type: '正则表达式', pattern: '[A-Z]\\d{8}' },
        { title: '驾驶证号', key: 'license', type: '正则表达式', pattern: '\\d{18}' }
      ]
    },
    {
      title: '金融信息',
      key: 'financial',
      children: [
        { title: '银行卡号', key: 'bank_card', type: '正则表达式', pattern: '\\d{16,19}' },
        { title: '信用卡号', key: 'credit_card', type: '正则表达式', pattern: '\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4}[\\s-]?\\d{4}' },
        { title: '支付宝账号', key: 'alipay', type: '正则表达式', pattern: '[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}|1[3-9]\\d{9}' },
        { title: '微信支付', key: 'wechat_pay', type: '关键词匹配', pattern: '微信支付|WeChat Pay' },
        { title: 'IBAN号码', key: 'iban', type: '正则表达式', pattern: '[A-Z]{2}\\d{2}[A-Z0-9]{4}\\d{7}([A-Z0-9]?){0,16}' }
      ]
    },
    {
      title: '商业机密',
      key: 'business',
      children: [
        { title: '技术文档', key: 'tech_doc', type: '关键词匹配', pattern: '技术方案|架构设计|API文档' },
        { title: '财务报表', key: 'financial_report', type: '关键词匹配', pattern: '财务报表|利润表|资产负债表' },
        { title: '客户名单', key: 'customer_list', type: '关键词匹配', pattern: '客户名单|客户信息|联系方式' },
        { title: '合同协议', key: 'contract', type: '关键词匹配', pattern: '合同|协议|保密协议' },
        { title: '价格信息', key: 'pricing', type: '关键词匹配', pattern: '价格|报价|成本' }
      ]
    },
    {
      title: '内部信息',
      key: 'internal',
      children: [
        { title: '员工信息', key: 'employee', type: '关键词匹配', pattern: '员工档案|人事信息|薪资' },
        { title: '组织架构', key: 'org_structure', type: '关键词匹配', pattern: '组织架构|部门结构|人员配置' },
        { title: '内部通知', key: 'internal_notice', type: '关键词匹配', pattern: '内部通知|公司公告|会议纪要' },
        { title: '项目计划', key: 'project_plan', type: '关键词匹配', pattern: '项目计划|开发计划|产品路线图' },
        { title: '密码信息', key: 'password', type: '正则表达式', pattern: 'password|pwd|密码' }
      ]
    }
  ]

  // 生成剪贴板操作数据
  const generateClipboardOperations = () => {
    const operations = [
      { key: 'copy_text', title: '复制文本内容', type: '复制操作' },
      { key: 'copy_image', title: '复制图片内容', type: '复制操作' },
      { key: 'copy_file', title: '复制文件路径', type: '复制操作' },
      { key: 'copy_url', title: '复制网页链接', type: '复制操作' },
      { key: 'copy_code', title: '复制代码片段', type: '复制操作' },
      { key: 'paste_text', title: '粘贴文本内容', type: '粘贴操作' },
      { key: 'paste_image', title: '粘贴图片内容', type: '粘贴操作' },
      { key: 'paste_file', title: '粘贴文件内容', type: '粘贴操作' },
      { key: 'paste_url', title: '粘贴网页链接', type: '粘贴操作' },
      { key: 'paste_code', title: '粘贴代码片段', type: '粘贴操作' },
      { key: 'cut_text', title: '剪切文本内容', type: '剪切操作' },
      { key: 'cut_image', title: '剪切图片内容', type: '剪切操作' },
      { key: 'cut_file', title: '剪切文件内容', type: '剪切操作' },
      { key: 'screenshot_copy', title: '截图复制', type: '特殊操作' },
      { key: 'screen_record', title: '屏幕录制', type: '特殊操作' }
    ]
    
    return operations.map(op => ({
      key: op.key,
      value: op.key,
      title: op.title,
      type: op.type
    }))
  }

  // 渠道数据
  const channelData = {
    external: generateExternalDevices(),
    desktop: generateDesktopSoftware(),
    web: generateWebApplications(),
    clipboard: generateClipboardOperations()
  }

  // 敏感数据规则树形结构
  const sensitiveDataTree = [
    {
      title: '个人信息',
      key: 'personal',
      children: [
        { title: '身份证号码', key: 'id_card', id: 1, pattern: '正则表达式', status: 'active' },
        { title: '手机号码', key: 'phone', id: 2, pattern: '正则表达式', status: 'active' },
        { title: '邮箱地址', key: 'email', id: 3, pattern: '正则表达式', status: 'active' },
        { title: '家庭住址', key: 'address', id: 4, pattern: '关键词匹配', status: 'active' },
        { title: '银行卡号', key: 'bank_card', id: 5, pattern: '正则表达式', status: 'active' }
      ]
    },
    {
      title: '商业机密',
      key: 'business',
      children: [
        { title: '财务报表', key: 'financial', id: 6, pattern: '关键词匹配', status: 'active' },
        { title: '技术文档', key: 'technical', id: 7, pattern: '关键词匹配', status: 'active' },
        { title: '客户信息', key: 'customer', id: 8, pattern: '关键词匹配', status: 'active' },
        { title: '合同协议', key: 'contract', id: 9, pattern: '关键词匹配', status: 'active' },
        { title: '战略规划', key: 'strategy', id: 10, pattern: '关键词匹配', status: 'active' }
      ]
    },
    {
      title: '技术资料',
      key: 'technical_data',
      children: [
        { title: '源代码', key: 'source_code', id: 11, pattern: '文件类型', status: 'active' },
        { title: '设计图纸', key: 'design', id: 12, pattern: '文件类型', status: 'active' },
        { title: '数据库结构', key: 'database', id: 13, pattern: '关键词匹配', status: 'active' },
        { title: 'API文档', key: 'api_doc', id: 14, pattern: '关键词匹配', status: 'active' },
        { title: '系统架构', key: 'architecture', id: 15, pattern: '关键词匹配', status: 'active' }
      ]
    },
    {
      title: '法律合规',
      key: 'legal',
      children: [
        { title: '法律文件', key: 'legal_doc', id: 16, pattern: '关键词匹配', status: 'active' },
        { title: '合规报告', key: 'compliance', id: 17, pattern: '关键词匹配', status: 'active' },
        { title: '审计记录', key: 'audit', id: 18, pattern: '关键词匹配', status: 'active' },
        { title: '知识产权', key: 'ip', id: 19, pattern: '关键词匹配', status: 'active' },
        { title: '监管要求', key: 'regulation', id: 20, pattern: '关键词匹配', status: 'active' }
      ]
    }
  ]

  // 员工和设备数据
  const employeeData = [
    { key: 'emp1', value: 'emp1', title: '张三 (研发部)', department: '研发部' },
    { key: 'emp2', value: 'emp2', title: '李四 (市场部)', department: '市场部' },
    { key: 'emp3', value: 'emp3', title: '王五 (财务部)', department: '财务部' },
    { key: 'emp4', value: 'emp4', title: '赵六 (人事部)', department: '人事部' },
    { key: 'emp5', value: 'emp5', title: '孙七 (运营部)', department: '运营部' }
  ]

  const deviceData = [
    { key: 'dev1', value: 'dev1', title: 'PC-001 (张三的电脑)', type: '台式机' },
    { key: 'dev2', value: 'dev2', title: 'LAPTOP-002 (李四的笔记本)', type: '笔记本' },
    { key: 'dev3', value: 'dev3', title: 'MOBILE-003 (王五的手机)', type: '移动设备' },
    { key: 'dev4', value: 'dev4', title: 'TABLET-004 (赵六的平板)', type: '平板电脑' },
    { key: 'dev5', value: 'dev5', title: 'SERVER-005 (测试服务器)', type: '服务器' }
  ]

  const handleTemplateSelect = (templateId: string) => {
    const template = policyTemplates.find(t => t.id === templateId)
    if (template) {
      setSelectedTemplate(templateId)
      setPolicyConfig(prev => ({
        ...prev,
        template: templateId,
        priority: template.config.priority,
        disposalAction: template.config.disposalAction,
        channels: template.config.channels
      }))
      setShowTemplateSelector(false)
      Message.success(`已切换到${template.name}`)
    }
  }

  const handleStepNext = () => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleStepPrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handlePolicySubmit = () => {
    Notification.success({
      title: '策略创建成功',
      content: `策略"${policyConfig.name}"已成功创建并生效`
    })
    navigate('/policy-center')
  }

  const handleSensitiveRuleSelect = (selectedKeys: string[]) => {
    const ruleIds = selectedKeys.map(key => {
      const parts = key.split('_')
      return parseInt(parts[parts.length - 1])
    }).filter(id => !isNaN(id)).map(id => id.toString())
    setSelectedSensitiveRules(ruleIds)
  }

  const handleSensitiveRuleConfirm = () => {
    setPolicyConfig(prev => ({
      ...prev,
      outboundContent: [...new Set([...prev.outboundContent, ...selectedSensitiveRules])]
    }))
    setSensitiveDataDrawerVisible(false)
    Message.success(`已添加 ${selectedSensitiveRules.length} 个敏感数据规则`)
  }

  const getAllRules = () => {
    const allRules = []
    sensitiveDataTree.forEach(group => {
      if (group.children) {
        allRules.push(...group.children)
      }
    })
    return allRules
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#F7F8FA', 
      padding: '24px',
      maxWidth: '1920px',
      minWidth: '1440px',
      margin: '0 auto'
    }}>
      {/* 页面头部 */}
      <div style={{ 
        marginBottom: '32px', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '16px',
        padding: '20px 24px',
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        border: '1px solid #F2F3F5'
      }}>
        <Button 
          icon={<ArrowLeft size={16} />} 
          onClick={() => navigate('/policy-center')}
          style={{ 
            padding: '8px 12px',
            borderRadius: '8px',
            border: '1px solid #E5E6EB',
            backgroundColor: '#F7F8FA'
          }}
        />
        <div>
          <Title heading={3} style={{ margin: 0, color: '#1D2129', fontWeight: 600 }}>创建文件外发策略</Title>
          <Text type='secondary' style={{ fontSize: '14px', marginTop: '4px' }}>配置文件外发的安全策略，保护企业数据安全</Text>
        </div>
      </div>

      {/* 步骤指示器 */}
      <Card style={{ 
        marginBottom: '32px',
        borderRadius: '12px',
        border: '1px solid #F2F3F5',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)'
      }}>
        <Steps
          current={currentStep}
          style={{ maxWidth: '600px', margin: '0 auto', padding: '24px 32px' }}
        >
          <Steps.Step 
            title="策略配置" 
            description="基础设置" 
            style={{ fontSize: '16px' }}
          />
          <Steps.Step 
            title="配置预览" 
            description="确认信息" 
            style={{ fontSize: '16px' }}
          />
          <Steps.Step 
            title="生效评估" 
            description="风险评估" 
            style={{ fontSize: '16px' }}
          />
        </Steps>
      </Card>

      {/* 步骤1: 策略配置 */}
      {currentStep === 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* 策略模板选择 */}
          <Card 
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lightbulb size={16} style={{ color: '#FF7D00' }} />
                <span>策略模板</span>
                <Tag color="orange" size="small">AI推荐</Tag>
              </div>
            }
            extra={
              <Button 
                size="small" 
                onClick={() => setShowTemplateSelector(!showTemplateSelector)}
                style={{ color: '#722ED1' }}
              >
                切换模板
              </Button>
            }
            style={{
              borderRadius: '12px',
              border: '1px solid #F2F3F5',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
              minHeight: '200px'
            }}
          >
            {!showTemplateSelector ? (
              <div style={{ 
                padding: '20px', 
                border: '2px solid #722ED1', 
                borderRadius: '8px',
                background: 'linear-gradient(135deg, rgba(114, 46, 209, 0.05) 0%, rgba(146, 84, 222, 0.05) 100%)'
              }}>
                {(() => {
                  const template = policyTemplates.find(t => t.id === selectedTemplate)
                  return template ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span style={{ fontSize: '32px' }}>{template.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '18px', fontWeight: 600, color: '#722ED1', marginBottom: '4px' }}>{template.name}</div>
                        <div style={{ color: '#86909C', fontSize: '14px' }}>{template.description}</div>
                      </div>
                      <Tag color="purple" size="small">已选择</Tag>
                    </div>
                  ) : null
                })()} 
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                {policyTemplates.map(template => (
                  <div
                    key={template.id}
                    onClick={() => handleTemplateSelect(template.id)}
                    style={{
                      padding: '20px',
                      border: selectedTemplate === template.id ? '2px solid #722ED1' : '1px solid #E5E6EB',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      background: selectedTemplate === template.id 
                        ? 'linear-gradient(135deg, rgba(114, 46, 209, 0.05) 0%, rgba(146, 84, 222, 0.05) 100%)'
                        : '#FFFFFF',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span style={{ fontSize: '24px' }}>{template.icon}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '16px' }}>{template.name}</div>
                        <div style={{ color: '#86909C', fontSize: '14px', marginTop: '4px' }}>{template.description}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* 基础配置 */}
          <Card title="基础配置">
            <Form layout="vertical">
              <Grid.Row gutter={24}>
                <Grid.Col span={12}>
                  <Form.Item label="策略名称" required>
                    <Input 
                      placeholder="请输入策略名称"
                      value={policyConfig.name}
                      onChange={(value) => setPolicyConfig(prev => ({ ...prev, name: value }))}
                    />
                  </Form.Item>
                </Grid.Col>
                <Grid.Col span={12}>
                  <Form.Item label="策略描述">
                    <Input 
                      placeholder="请输入策略描述"
                      value={policyConfig.description}
                      onChange={(value) => setPolicyConfig(prev => ({ ...prev, description: value }))}
                    />
                  </Form.Item>
                </Grid.Col>
              </Grid.Row>
              <Form.Item label={`优先级: ${policyConfig.priority}`}>
                <Slider
                  value={policyConfig.priority}
                  onChange={(value) => setPolicyConfig(prev => ({ ...prev, priority: Array.isArray(value) ? value[0] : value }))}
                  marks={{
                    0: '低',
                    50: '中',
                    100: '高'
                  }}
                  style={{ width: '400px' }}
                />
              </Form.Item>
            </Form>
          </Card>

          {/* 渠道配置 */}
          <Card title="渠道配置">
            <Tabs>
              <Tabs.TabPane key="external" title="外设设备">
                <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text type="secondary">选择允许的外部设备类型</Text>
                  <Button 
                    size="small" 
                    onClick={() => {
                      const allDeviceKeys = channelData.external.map(d => d.key)
                      setPolicyConfig(prev => ({ 
                        ...prev, 
                        channels: { 
                          ...prev.channels, 
                          external: policyConfig.channels.external.length === allDeviceKeys.length ? [] : allDeviceKeys 
                        }
                      }))
                    }}
                  >
                    {policyConfig.channels.external.length === channelData.external.length ? '取消全选' : '全选'}
                  </Button>
                </div>
                <Transfer
                  dataSource={channelData.external}
                  targetKeys={policyConfig.channels.external}
                  onChange={(targetKeys) => 
                    setPolicyConfig(prev => ({
                      ...prev,
                      channels: { ...prev.channels, external: targetKeys }
                    }))
                  }
                  render={(item) => {
                     const customItem = item as any
                     return (
                       <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                         <span>{customItem.icon}</span>
                         <span>{customItem.title}</span>
                       </div>
                     )
                   }}
                  style={{ width: '100%' }}
                />
              </Tabs.TabPane>
              <Tabs.TabPane key="desktop" title="桌面软件">
                <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text type="secondary">选择允许的桌面软件应用</Text>
                  <Button 
                    size="small" 
                    onClick={() => {
                      const allSoftwareKeys = channelData.desktop.map(s => s.key)
                      setPolicyConfig(prev => ({ 
                        ...prev, 
                        channels: { 
                          ...prev.channels, 
                          desktop: policyConfig.channels.desktop.length === allSoftwareKeys.length ? [] : allSoftwareKeys 
                        }
                      }))
                    }}
                  >
                    {policyConfig.channels.desktop.length === channelData.desktop.length ? '取消全选' : '全选'}
                  </Button>
                </div>
                <Transfer
                  dataSource={channelData.desktop}
                  targetKeys={policyConfig.channels.desktop}
                  onChange={(targetKeys) => 
                    setPolicyConfig(prev => ({
                      ...prev,
                      channels: { ...prev.channels, desktop: targetKeys }
                    }))
                  }
                  render={(item) => {
                     const customItem = item as any
                     return (
                       <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                         <span style={{ fontSize: '12px', color: '#86909C' }}>[{customItem.category}]</span>
                         <span>{customItem.title}</span>
                       </div>
                     )
                   }}
                  style={{ width: '100%' }}
                />
              </Tabs.TabPane>
              <Tabs.TabPane key="web" title="Web应用">
                <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text type="secondary">选择允许的Web应用程序</Text>
                  <Button 
                    size="small" 
                    onClick={() => {
                      const allWebKeys = channelData.web.map(w => w.key)
                      setPolicyConfig(prev => ({ 
                        ...prev, 
                        channels: { 
                          ...prev.channels, 
                          web: policyConfig.channels.web.length === allWebKeys.length ? [] : allWebKeys 
                        }
                      }))
                    }}
                  >
                    {policyConfig.channels.web.length === channelData.web.length ? '取消全选' : '全选'}
                  </Button>
                </div>
                <Transfer
                  dataSource={channelData.web}
                  targetKeys={policyConfig.channels.web}
                  onChange={(targetKeys) => 
                    setPolicyConfig(prev => ({
                      ...prev,
                      channels: { ...prev.channels, web: targetKeys }
                    }))
                  }
                  render={(item) => {
                     const customItem = item as any
                     return (
                       <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                         <span style={{ fontSize: '12px', color: '#86909C' }}>[{customItem.category}]</span>
                         <span>{customItem.title}</span>
                       </div>
                     )
                   }}
                  style={{ width: '100%' }}
                />
              </Tabs.TabPane>
              <Tabs.TabPane key="clipboard" title="剪贴板操作">
                <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text type="secondary">选择允许的剪贴板操作类型</Text>
                  <Button 
                    size="small" 
                    onClick={() => {
                      const allClipboardKeys = channelData.clipboard.map(c => c.key)
                      setPolicyConfig(prev => ({ 
                        ...prev, 
                        channels: { 
                          ...prev.channels, 
                          clipboard: policyConfig.channels.clipboard.length === allClipboardKeys.length ? [] : allClipboardKeys 
                        }
                      }))
                    }}
                  >
                    {policyConfig.channels.clipboard.length === channelData.clipboard.length ? '取消全选' : '全选'}
                  </Button>
                </div>
                <Transfer
                  dataSource={channelData.clipboard}
                  targetKeys={policyConfig.channels.clipboard}
                  onChange={(targetKeys) => 
                    setPolicyConfig(prev => ({
                      ...prev,
                      channels: { ...prev.channels, clipboard: targetKeys }
                    }))
                  }
                  render={(item) => {
                     const customItem = item as any
                     return (
                       <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                         <span style={{ fontSize: '12px', color: '#86909C' }}>[{customItem.type}]</span>
                         <span>{customItem.title}</span>
                       </div>
                     )
                   }}
                  style={{ width: '100%' }}
                />
              </Tabs.TabPane>
            </Tabs>
          </Card>

          {/* 外发内容 */}
          <Card 
            title="外发内容"
            extra={
              <Button 
                size="small" 
                onClick={() => setSensitiveDataDrawerVisible(true)}
                style={{ color: '#722ED1' }}
              >
                <Plus size={16} />添加敏感数据规则
              </Button>
            }
          >
            {policyConfig.outboundContent.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px', color: '#86909C' }}>
                <File size={24} style={{ marginBottom: '16px' }} />
                <div>暂无敏感数据规则，点击"添加敏感数据规则"开始配置</div>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '12px' }}>
                {policyConfig.outboundContent.map((ruleId) => {
                  const rule = getAllRules().find(r => r.id === ruleId)
                  return rule ? (
                    <div key={ruleId} style={{
                      padding: '16px',
                      border: '1px solid #E5E6EB',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: '#FFFFFF'
                    }}>
                      <div>
                        <span style={{ fontWeight: 600, fontSize: '14px' }}>{rule.title}</span>
                        <Tag color="blue" size="small" style={{ marginLeft: '12px' }}>{rule.pattern}</Tag>
                      </div>
                      <Button 
                        size="mini" 
                        status="danger"
                        onClick={() => {
                          setPolicyConfig(prev => ({
                            ...prev,
                            outboundContent: prev.outboundContent.filter(id => id !== ruleId)
                          }))
                        }}
                      >
                        移除
                      </Button>
                    </div>
                  ) : null
                })}
              </div>
            )}
          </Card>

          {/* 处置动作 */}
          <Card title="处置动作">
            <Radio.Group
              value={policyConfig.disposalAction}
              onChange={(value) => setPolicyConfig(prev => ({ ...prev, disposalAction: value }))}
            >
              <div style={{ display: 'grid', gap: '16px' }}>
                <Radio value="release">
                  <div style={{ marginLeft: '12px' }}>
                    <div style={{ fontWeight: 600, color: '#00B42A', fontSize: '16px' }}>放行</div>
                    <div style={{ fontSize: '14px', color: '#86909C', marginTop: '4px' }}>允许文件外发，记录操作日志</div>
                  </div>
                </Radio>
                <Radio value="audit">
                  <div style={{ marginLeft: '12px' }}>
                    <div style={{ fontWeight: 600, color: '#FF7D00', fontSize: '16px' }}>审计</div>
                    <div style={{ fontSize: '14px', color: '#86909C', marginTop: '4px' }}>需要管理员审批后才能外发</div>
                  </div>
                </Radio>
                <Radio value="block">
                  <div style={{ marginLeft: '12px' }}>
                    <div style={{ fontWeight: 600, color: '#F53F3F', fontSize: '16px' }}>阻断</div>
                    <div style={{ fontSize: '14px', color: '#86909C', marginTop: '4px' }}>禁止文件外发，并发送通知</div>
                  </div>
                </Radio>
              </div>
            </Radio.Group>
            
            {policyConfig.disposalAction === 'block' && (
              <div style={{ marginTop: '24px', padding: '20px', backgroundColor: '#FFF2E8', borderRadius: '8px' }}>
                <div style={{ marginBottom: '16px', fontWeight: 600, fontSize: '16px' }}>通知选项:</div>
                <Checkbox.Group
                  value={Object.keys(policyConfig.notificationOptions).filter(key => policyConfig.notificationOptions[key])}
                  onChange={(values) => {
                    const newOptions = {
                      email: values.includes('email'),
                      sms: values.includes('sms'),
                      popup: values.includes('popup')
                    }
                    setPolicyConfig(prev => ({ ...prev, notificationOptions: newOptions }))
                  }}
                >
                  <div style={{ display: 'flex', gap: '24px' }}>
                    <Checkbox value="popup">弹窗通知</Checkbox>
                    <Checkbox value="email">邮件通知</Checkbox>
                    <Checkbox value="sms">短信通知</Checkbox>
                  </div>
                </Checkbox.Group>
              </div>
            )}
          </Card>

          {/* 作用范围 */}
          <Card title="作用范围">
            <Tabs>
              <Tabs.TabPane key="employees" title="员工范围">
                <Transfer
                  dataSource={employeeData}
                  targetKeys={policyConfig.scope.employees}
                  onChange={(targetKeys) => 
                    setPolicyConfig(prev => ({
                      ...prev,
                      scope: { ...prev.scope, employees: targetKeys }
                    }))
                  }
                  render={(item) => (item as any).title}
                  style={{ width: '100%' }}
                />
              </Tabs.TabPane>
              <Tabs.TabPane key="devices" title="设备范围">
                <Transfer
                  dataSource={deviceData}
                  targetKeys={policyConfig.scope.devices}
                  onChange={(targetKeys) => 
                    setPolicyConfig(prev => ({
                      ...prev,
                      scope: { ...prev.scope, devices: targetKeys }
                    }))
                  }
                  render={(item) => (item as any).title}
                  style={{ width: '100%' }}
                />
              </Tabs.TabPane>
              <Tabs.TabPane key="exclusions" title="排除范围">
                <Transfer
                  dataSource={[...employeeData, ...deviceData]}
                  targetKeys={policyConfig.scope.exclusions}
                  onChange={(targetKeys) => 
                    setPolicyConfig(prev => ({
                      ...prev,
                      scope: { ...prev.scope, exclusions: targetKeys }
                    }))
                  }
                  render={(item) => (item as any).title}
                  style={{ width: '100%' }}
                />
              </Tabs.TabPane>
            </Tabs>
          </Card>
        </div>
      )}

      {/* 步骤2: 配置预览 */}
      {currentStep === 1 && (
        <Card title="策略配置预览">
          <div style={{ display: 'grid', gap: '24px' }}>
            <div>
              <Typography.Title heading={6}>基础信息</Typography.Title>
              <div style={{ padding: '16px', backgroundColor: '#F7F8FA', borderRadius: '8px' }}>
                <div style={{ marginBottom: '8px' }}><strong>策略名称:</strong> {policyConfig.name || '未设置'}</div>
                <div style={{ marginBottom: '8px' }}><strong>策略描述:</strong> {policyConfig.description || '未设置'}</div>
                <div><strong>优先级:</strong> {policyConfig.priority}</div>
              </div>
            </div>
            
            <div>
              <Typography.Title heading={6}>渠道配置</Typography.Title>
              <div style={{ padding: '16px', backgroundColor: '#F7F8FA', borderRadius: '8px' }}>
                <div style={{ marginBottom: '8px' }}><strong>外设设备:</strong> {policyConfig.channels.external.length} 个</div>
                <div style={{ marginBottom: '8px' }}><strong>桌面软件:</strong> {policyConfig.channels.desktop.length} 个</div>
                <div style={{ marginBottom: '8px' }}><strong>Web应用:</strong> {policyConfig.channels.web.length} 个</div>
                <div><strong>剪贴板操作:</strong> {policyConfig.channels.clipboard.length} 个</div>
              </div>
            </div>
            
            <div>
              <Typography.Title heading={6}>敏感数据规则</Typography.Title>
              <div style={{ padding: '16px', backgroundColor: '#F7F8FA', borderRadius: '8px' }}>
                <div><strong>已选择规则:</strong> {policyConfig.outboundContent.length} 个</div>
              </div>
            </div>
            
            <div>
              <Typography.Title heading={6}>处置动作</Typography.Title>
              <div style={{ padding: '16px', backgroundColor: '#F7F8FA', borderRadius: '8px' }}>
                <Tag color={policyConfig.disposalAction === 'release' ? 'green' : policyConfig.disposalAction === 'audit' ? 'orange' : 'red'}>
                  {policyConfig.disposalAction === 'release' ? '放行' : policyConfig.disposalAction === 'audit' ? '审计' : '阻断'}
                </Tag>
              </div>
            </div>
            
            <div>
              <Typography.Title heading={6}>作用范围</Typography.Title>
              <div style={{ padding: '16px', backgroundColor: '#F7F8FA', borderRadius: '8px' }}>
                <div style={{ marginBottom: '8px' }}><strong>员工范围:</strong> {policyConfig.scope.employees.length} 个</div>
                <div style={{ marginBottom: '8px' }}><strong>设备范围:</strong> {policyConfig.scope.devices.length} 个</div>
                <div><strong>排除范围:</strong> {policyConfig.scope.exclusions.length} 个</div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* 步骤3: 生效评估 */}
      {currentStep === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card 
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Shield size={16} style={{ color: '#00B42A' }} />
                <span>AI风险评估</span>
                <Tag color="green" size="small">智能分析</Tag>
              </div>
            }
          >
            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, rgba(0, 180, 42, 0.1) 0%, rgba(0, 180, 42, 0.05) 100%)',
                borderRadius: '8px',
                border: '1px solid rgba(0, 180, 42, 0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <Check size={20} style={{ color: '#00B42A' }} />
                  <span style={{ fontWeight: 600, color: '#00B42A', fontSize: '16px' }}>策略配置完整性检查</span>
                </div>
                <div style={{ color: '#4E5969', fontSize: '14px' }}>所有必要配置项已完成，策略可以正常生效</div>
              </div>
              
              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, rgba(255, 125, 0, 0.1) 0%, rgba(255, 125, 0, 0.05) 100%)',
                borderRadius: '8px',
                border: '1px solid rgba(255, 125, 0, 0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <AlertTriangle size={20} style={{ color: '#FF7D00' }} />
                  <span style={{ fontWeight: 600, color: '#FF7D00', fontSize: '16px' }}>潜在影响评估</span>
                </div>
                <div style={{ color: '#4E5969', fontSize: '14px' }}>预计影响 {policyConfig.scope.employees.length + policyConfig.scope.devices.length} 个对象，建议分阶段部署</div>
              </div>
              
              <div style={{
                padding: '20px',
                background: 'linear-gradient(135deg, rgba(114, 46, 209, 0.1) 0%, rgba(146, 84, 222, 0.05) 100%)',
                borderRadius: '8px',
                border: '1px solid rgba(114, 46, 209, 0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <Bot size={20} style={{ color: '#722ED1' }} />
                  <span style={{ fontWeight: 600, color: '#722ED1', fontSize: '16px' }}>AI智能建议</span>
                </div>
                <div style={{ color: '#4E5969', fontSize: '14px' }}>建议在生产环境部署前先在测试环境验证策略效果，确保业务流程不受影响</div>
              </div>

              <div style={{
                padding: '20px',
                backgroundColor: '#F7F8FA',
                borderRadius: '8px',
                border: '1px solid #E5E6EB'
              }}>
                <div style={{ fontWeight: 600, marginBottom: '16px', fontSize: '16px' }}>详细评估报告</div>
                <div style={{ display: 'grid', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>策略覆盖率:</span>
                    <span style={{ fontWeight: 600, color: '#00B42A' }}>85%</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>预期阻断率:</span>
                    <span style={{ fontWeight: 600, color: '#FF7D00' }}>12%</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>误报风险:</span>
                    <span style={{ fontWeight: 600, color: '#F53F3F' }}>低</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>合规性评分:</span>
                    <span style={{ fontWeight: 600, color: '#00B42A' }}>92分</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* 底部操作按钮 */}
      <Card>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center'
        }}>
          <div>
            {currentStep > 0 && (
              <Button onClick={handleStepPrev} size="large">
                <ChevronLeft size={16} />上一步
              </Button>
            )}
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Button size="large" onClick={() => navigate('/policy-center')}>取消</Button>
            {currentStep < 2 ? (
              <Button type="primary" size="large" onClick={handleStepNext}>
                下一步<ChevronRight size={16} />
              </Button>
            ) : (
              <Button 
                type="primary" 
                size="large"
                onClick={handlePolicySubmit}
                style={{
                  background: 'linear-gradient(135deg, #722ED1 0%, #9254DE 100%)',
                  border: 'none'
                }}
              >
                <Check size={16} />创建策略
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* 敏感数据规则抽屉 */}
      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Settings size={18} style={{ color: '#165DFF' }} />
            <span style={{ fontSize: '16px', fontWeight: 600 }}>选择敏感数据规则</span>
          </div>
        }
        visible={sensitiveDataDrawerVisible}
        onCancel={() => setSensitiveDataDrawerVisible(false)}
        width={900}
        footer={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text type="secondary">已选择 {policyConfig.outboundContent.length} 条规则</Text>
            <div>
              <Button onClick={() => setSensitiveDataDrawerVisible(false)} style={{ marginRight: '12px' }}>
                取消
              </Button>
              <Button type="primary" onClick={() => setSensitiveDataDrawerVisible(false)}>
                确定选择
              </Button>
            </div>
          </div>
        }
      >
        <div style={{ padding: '20px 0' }}>
          <div style={{ marginBottom: '20px', padding: '16px', backgroundColor: '#F7F8FA', borderRadius: '8px' }}>
            <Text style={{ fontSize: '14px', color: '#4E5969' }}>选择需要检测的敏感数据类型，支持多选。系统将根据所选规则对外发文件进行内容检测。</Text>
          </div>
          
          <Tree
            checkable
            checkedKeys={policyConfig.outboundContent}
            onCheck={(checkedKeys) => {
              const keys = Array.isArray(checkedKeys) ? checkedKeys : (checkedKeys as any).checked || []
              setPolicyConfig(prev => ({
                ...prev,
                outboundContent: keys as string[]
              }))
            }}
            treeData={sensitiveDataTreeData.map(category => ({
              title: (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 0' }}>
                  <span style={{ fontWeight: 600, fontSize: '15px', color: '#1D2129' }}>{category.title}</span>
                  <Tag size="small" color="blue">{category.children.length}项</Tag>
                </div>
              ),
              key: category.key,
              children: category.children.map(rule => ({
                title: (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <div>
                      <span style={{ fontSize: '14px', fontWeight: 500 }}>{rule.title}</span>
                      <div style={{ fontSize: '12px', color: '#86909C', marginTop: '2px' }}>
                        类型: {rule.type} | 规则: {rule.pattern}
                      </div>
                    </div>
                    <Tag size="small" color={rule.type === '正则表达式' ? 'green' : 'orange'}>
                      {rule.type}
                    </Tag>
                  </div>
                ),
                key: rule.key,
                isLeaf: true
              }))
            }))}
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E6EB',
              borderRadius: '8px',
              padding: '16px'
            }}
          />
        </div>
      </Drawer>
    </div>
  )
}

export default FileOutboundPolicyCreate