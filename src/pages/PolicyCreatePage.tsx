import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Form,
  Input,
  Select,
  Button,
  Card,
  Steps,
  Slider,
  Radio,
  Checkbox,
  Table,
  Tag,
  Space,
  Typography,
  Grid,
  Divider,
  Transfer,
  Tabs,
  Switch,
  Tree,
  Drawer,
  Modal
} from '@arco-design/web-react'
import RuleDrawer from '../components/RuleDrawer'
import {
  ArrowLeft,
  FileText,
  Mail,
  MessageSquare,
  Smartphone,
  HardDrive,
  Cloud,
  Wifi,
  Search,
  ChevronDown,
  ChevronRight,
  Plus,
  Loader2,
  Monitor,
  Bot,
  FolderOpen,
  Zap,
  FileSpreadsheet,
  Send,
  Brain,
  Palette,
  X,
  Check,
  CheckCircle,
  AlertTriangle,
  Users,
  BarChart3,
  Activity,
  TrendingUp,
  Lightbulb,
  Info,
  Settings,
  Shield,
  Globe,
  Upload,
  Download
} from 'lucide-react'

const { Title, Text } = Typography
const { Option } = Select

// 样式定义
const stepStyles = `
  .arco-steps {
    padding: 16px 0 !important;
    max-width: 2000px !important;
    margin: 0 auto !important;
    display: flex !important;
    justify-content: center !important;
  }
  .arco-steps-item {
    position: relative;
    flex: 1 !important;
    text-align: center !important;
  }
  .arco-steps-item-icon {
    width: 32px !important;
    height: 32px !important;
    border-radius: 50% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    background: #f5f5f5 !important;
    border: 2px solid #d9d9d9 !important;
    transition: all 0.3s ease !important;
    margin: 0 auto !important;
  }
  .arco-steps-icon {
    width: 16px !important;
    height: 16px !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    color: #999 !important;
    line-height: 1 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
  .arco-steps-item-current .arco-steps-item-icon {
    background: linear-gradient(135deg, #1890ff 0%, #40a9ff 100%) !important;
    border-color: #1890ff !important;
    box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3) !important;
    transform: scale(1.1) !important;
  }
  .arco-steps-item-current .arco-steps-icon {
    color: white !important;
    font-weight: 700 !important;
  }
  .arco-steps-item-finish .arco-steps-item-icon {
    background: linear-gradient(135deg, #52c41a 0%, #73d13d 100%) !important;
    border-color: #52c41a !important;
  }
  .arco-steps-item-finish .arco-steps-icon {
    color: white !important;
  }
  .arco-steps-item-title {
    font-size: 14px !important;
    font-weight: 500 !important;
    color: #666 !important;
    margin-top: 8px !important;
    transition: all 0.3s ease !important;
  }
  .arco-steps-item-current .arco-steps-item-title {
    color: #1890ff !important;
    font-weight: 600 !important;
  }
  .arco-steps-item-description {
    font-size: 12px !important;
    color: #999 !important;
    margin-top: 4px !important;
    line-height: 1.3 !important;
  }
  .arco-steps-item-current .arco-steps-item-description {
    color: #666 !important;
  }
  .arco-steps-item-tail {
    background: #e8e8e8 !important;
    height: 2px !important;
    top: 16px !important;
    left: 50% !important;
    right: -50% !important;
    width: auto !important;
  }
  .arco-steps-item-finish .arco-steps-item-tail {
    background: linear-gradient(90deg, #52c41a 0%, #73d13d 100%) !important;
  }
  .arco-steps-item:last-child .arco-steps-item-tail {
    display: none !important;
  }
`

// 策略模板数据
const policyTemplates = [
  {
    value: 'empty',
    label: '空模板（自定义配置）',
    category: 'custom',
    icon: <FileText className="w-5 h-5" />,
    desc: '从零开始创建策略，根据实际需求自定义配置所有参数。适合有特殊需求或希望完全自主配置的场景。可以灵活选择监控范围、处置方式和生效对象，提供最大的配置自由度。'
  },
  {
    value: 'email-dlp',
    label: '邮件防泄漏策略',
    category: 'communication',
    icon: <Mail className="w-5 h-5" />,
    desc: '专门针对电子邮件通道的数据防泄漏策略。监控邮件正文和附件中的敏感信息，包括身份证号、银行卡号、机密文档等。支持邮件发送前的实时检测，可配置阻断、审批或仅记录等多种处置方式。适用于需要严格控制邮件外发的企业环境。'
  },
  {
    value: 'file-transfer',
    label: '文件传输管控',
    category: 'transfer',
    icon: <FileText className="w-5 h-5" />,
    desc: '全面管控各种文件传输行为的综合策略。覆盖云盘上传、即时通讯文件发送、代码仓库提交等多种文件外发场景。支持按文件类型、大小、内容进行精细化管控，可设置白名单和黑名单。特别适合研发、设计等需要频繁文件交互的部门。'
  },
  {
    value: 'im-control',
    label: '即时通讯管控',
    category: 'communication',
    icon: <MessageSquare className="w-5 h-5" />,
    desc: '针对企业即时通讯工具的专项管控策略。监控微信、QQ、钉钉、飞书等主流IM工具中的文字消息、文件传输和图片分享。支持关键词检测、文件类型限制和敏感内容识别。可配置不同的管控强度，平衡工作效率和数据安全。'
  },
  {
    value: 'usb-control',
    label: 'USB设备管控',
    category: 'device',
    icon: <HardDrive className="w-5 h-5" />,
    desc: '严格管控USB存储设备使用的安全策略。支持U盘、移动硬盘、手机等USB设备的接入控制和数据传输监控。可配置设备白名单、文件类型限制和传输方向控制（只读/只写/禁止）。有效防止通过移动存储设备的数据泄露风险。'
  },
  {
    value: 'cloud-storage',
    label: '云存储管控',
    category: 'transfer',
    icon: <Cloud className="w-5 h-5" />,
    desc: '专门针对云存储服务的数据安全管控策略。监控百度网盘、阿里云盘、腾讯微云等主流云盘的文件上传行为。支持文件内容扫描、上传前审批和实时阻断功能。可配置允许的云存储服务白名单，防止敏感数据上传到未授权的云平台。'
  },
  {
    value: 'mobile-control',
    label: '移动设备管控',
    category: 'device',
    icon: <Smartphone className="w-5 h-5" />,
    desc: '全面管控移动设备接入和数据交互的安全策略。支持Android手机、iPhone、iPad等移动终端的连接控制。监控设备间的文件传输、照片同步和应用数据交换。可配置设备认证、传输加密和访问权限控制，确保移动办公场景下的数据安全。'
  },
  {
    value: 'network-control',
    label: '网络传输管控',
    category: 'transfer',
    icon: <Wifi className="w-5 h-5" />,
    desc: '监控网络层面数据传输的综合安全策略。覆盖HTTP/HTTPS、FTP、SMTP等多种网络协议的数据流量检测。支持深度包检测（DPI）技术，识别加密传输中的敏感内容。可配置网络访问控制、带宽限制和异常流量告警，构建全方位的网络安全防护体系。'
  }
]

// 优先级辅助函数
const getPriorityLabel = (priority: number) => {
  if (priority <= 30) return '低'
  if (priority <= 70) return '中'
  return '高'
}

const getPriorityColor = (priority: number) => {
  if (priority <= 30) return 'green'
  if (priority <= 70) return 'orange'
  return 'red'
}

// 状态辅助函数
const getStatusColor = (status: string) => {
  switch (status) {
    case '启用': return 'green'
    case '禁用': return 'red'
    case '草稿': return 'gray'
    default: return 'blue'
  }
}

// 6大类通道配置
const transferMethods = [
  {
    value: 'desktop-apps',
    label: '桌面应用',
    icon: <HardDrive className="w-4 h-4" />,
    subCategories: [
      {
        value: 'im-software',
        label: 'IM软件',
        icon: <MessageSquare className="w-4 h-4" />,
        software: [
          { value: 'wechat', label: '微信', icon: <MessageSquare className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'qq', label: 'QQ', icon: <MessageSquare className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'dingtalk', label: '钉钉', icon: <MessageSquare className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'feishu', label: '飞书', icon: <MessageSquare className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'teams', label: 'Microsoft Teams', icon: <MessageSquare className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'slack', label: 'Slack', icon: <MessageSquare className="w-4 h-4" />, auditSupport: false, blockSupport: false }
        ]
      },
      {
        value: 'cloud-software',
        label: '云盘软件',
        icon: <Cloud className="w-4 h-4" />,
        software: [
          { value: 'baidu-cloud', label: '百度网盘', icon: <Cloud className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'aliyun-drive', label: '阿里云盘', icon: <Cloud className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'tencent-cloud', label: '腾讯微云', icon: <Cloud className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'onedrive', label: 'OneDrive', icon: <Cloud className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'google-drive', label: 'Google Drive', icon: <Cloud className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'dropbox', label: 'Dropbox', icon: <Cloud className="w-4 h-4" />, auditSupport: false, blockSupport: false }
        ]
      },
      {
        value: 'ai-tools',
        label: 'AI工具',
        icon: <Smartphone className="w-4 h-4" />,
        software: [
          { value: 'chatgpt', label: 'ChatGPT', icon: <Smartphone className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'claude', label: 'Claude', icon: <Smartphone className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'tongyi', label: '通义千问', icon: <Smartphone className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'wenxin', label: '文心一言', icon: <Smartphone className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'kimi', label: 'Kimi', icon: <Smartphone className="w-4 h-4" />, auditSupport: true, blockSupport: false }
        ]
      },
      {
        value: 'email-clients',
        label: '邮件客户端',
        icon: <Mail className="w-4 h-4" />,
        software: [
          { value: 'outlook', label: 'Microsoft Outlook', icon: <Mail className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'thunderbird', label: 'Thunderbird', icon: <Mail className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'foxmail', label: 'Foxmail', icon: <Mail className="w-4 h-4" />, auditSupport: true, blockSupport: true }
        ]
      },
      {
        value: 'note-software',
        label: '云笔记软件',
        icon: <FileText className="w-4 h-4" />,
        software: [
          { value: 'notion', label: 'Notion', icon: <FileText className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'obsidian', label: 'Obsidian', icon: <FileText className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'onenote', label: 'OneNote', icon: <FileText className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'evernote', label: 'Evernote', icon: <FileText className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'youdao', label: '有道云笔记', icon: <FileText className="w-4 h-4" />, auditSupport: true, blockSupport: true }
        ]
      }
    ]
  },
  {
    value: 'web-sites',
    label: 'Web网站',
    icon: <Wifi className="w-4 h-4" />,
    subCategories: [
      {
        value: 'email-web',
        label: '邮箱网站',
        icon: <Mail className="w-4 h-4" />,
        software: [
          { value: 'gmail-web', label: 'Gmail', icon: <Mail className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'qq-mail-web', label: 'QQ邮箱', icon: <Mail className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: '163-mail-web', label: '163邮箱', icon: <Mail className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'outlook-web', label: 'Outlook网页版', icon: <Mail className="w-4 h-4" />, auditSupport: false, blockSupport: false }
        ]
      },
      {
        value: 'social-media',
        label: '社交媒体',
        icon: <MessageSquare className="w-4 h-4" />,
        software: [
          { value: 'weibo', label: '微博', icon: <MessageSquare className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'zhihu', label: '知乎', icon: <MessageSquare className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'linkedin', label: 'LinkedIn', icon: <MessageSquare className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'twitter', label: 'Twitter/X', icon: <MessageSquare className="w-4 h-4" />, auditSupport: false, blockSupport: false }
        ]
      },
      {
        value: 'cloud-storage-web',
        label: '云存储网站',
        icon: <Cloud className="w-4 h-4" />,
        software: [
          { value: 'baidu-cloud-web', label: '百度网盘网页版', icon: <Cloud className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'aliyun-drive-web', label: '阿里云盘网页版', icon: <Cloud className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'onedrive-web', label: 'OneDrive网页版', icon: <Cloud className="w-4 h-4" />, auditSupport: false, blockSupport: false }
        ]
      }
    ]
  },
  {
    value: 'external-storage',
    label: '终端通道',
    icon: <HardDrive className="w-4 h-4" />,
    subCategories: [
      {
        value: 'usb-devices',
        label: 'USB设备',
        icon: <HardDrive className="w-4 h-4" />,
        software: [
          { value: 'usb-flash', label: 'U盘', icon: <HardDrive className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'usb-hdd', label: '移动硬盘', icon: <HardDrive className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'usb-ssd', label: '移动SSD', icon: <HardDrive className="w-4 h-4" />, auditSupport: true, blockSupport: true }
        ]
      },
      {
        value: 'optical-media',
        label: '光盘介质',
        icon: <HardDrive className="w-4 h-4" />,
        software: [
          { value: 'cd-rom', label: 'CD-ROM', icon: <HardDrive className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'dvd-rom', label: 'DVD-ROM', icon: <HardDrive className="w-4 h-4" />, auditSupport: true, blockSupport: true },
          { value: 'blu-ray', label: '蓝光光盘', icon: <HardDrive className="w-4 h-4" />, auditSupport: true, blockSupport: true }
        ]
      },
      {
        value: 'mobile-devices',
        label: '移动设备',
        icon: <Smartphone className="w-4 h-4" />,
        software: [
          { value: 'android-phone', label: 'Android手机', icon: <Smartphone className="w-4 h-4" />, auditSupport: true, blockSupport: false },
          { value: 'iphone', label: 'iPhone', icon: <Smartphone className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'ipad', label: 'iPad', icon: <Smartphone className="w-4 h-4" />, auditSupport: false, blockSupport: false },
          { value: 'android-tablet', label: 'Android平板', icon: <Smartphone className="w-4 h-4" />, auditSupport: true, blockSupport: false }
        ]
      }
    ]
  }
]

// 将transferMethods转换为穿梭框数据源
const generateTransferDataSource = () => {
  const dataSource: any[] = []
  
  transferMethods.forEach(channel => {
    // 添加通道分组标题
    dataSource.push({
      key: channel.value,
      title: channel.label,
      disabled: true,
      isGroup: true,
      icon: channel.icon
    })
    
    // 添加子分类和软件
    channel.subCategories.forEach(subCategory => {
      // 添加子分类标题
      dataSource.push({
        key: `${channel.value}-${subCategory.value}`,
        title: `  ${subCategory.label}`,
        disabled: true,
        isSubGroup: true,
        icon: subCategory.icon,
        parentKey: channel.value
      })
      
      // 添加具体软件
      subCategory.software.forEach(software => {
        dataSource.push({
          key: `${channel.value}-${subCategory.value}-${software.value}`,
          title: `    ${software.label}`,
          icon: software.icon,
          auditSupport: software.auditSupport,
          parentKey: `${channel.value}-${subCategory.value}`,
          channelKey: channel.value,
          subCategoryKey: subCategory.value,
          softwareKey: software.value,
          channelLabel: channel.label,
          subCategoryLabel: subCategory.label,
          softwareLabel: software.label
        })
      })
    })
  })
  
  return dataSource
}

const transferDataSource = generateTransferDataSource()

// Tab配置数据
const tabsConfig = [
  {
    key: 'external-storage',
    title: '终端通道',
    icon: <HardDrive className="w-4 h-4" />,
    hasSwitch: true,
    description: '检测到将"文件"外发到 U 盘和硬盘，则会进行管控'
  },
  {
    key: 'web-sites',
    title: 'web网站',
    icon: <Wifi className="w-4 h-4" />,
    hasSwitch: true,
    description: '监控通过Web网站进行的文件上传和数据外发行为'
  },
  {
    key: 'email',
    title: '邮件',
    icon: <Mail className="w-4 h-4" />,
    hasSwitch: true,
    description: '监控通过邮件客户端和网页邮箱发送的文件和敏感信息'
  }
]

// 敏感数据规则模拟数据
const sensitiveDataRules = [
  {
    id: '1',
    name: '身份证号码检测',
    category: '个人信息',
    ruleType: '内置',
    lastModified: '2024-01-15',
    classification: '机密'
  },
  {
    id: '2',
    name: '银行卡号检测',
    category: '金融信息',
    ruleType: '内置',
    lastModified: '2024-01-14',
    classification: '机密'
  },
  {
    id: '3',
    name: '手机号码检测',
    category: '个人信息',
    ruleType: '内置',
    lastModified: '2024-01-13',
    classification: '内部'
  },
  {
    id: '4',
    name: '邮箱地址检测',
    category: '个人信息',
    ruleType: '内置',
    lastModified: '2024-01-12',
    classification: '内部'
  },
  {
    id: '5',
    name: '源代码检测',
    category: '技术资料',
    ruleType: '自定义',
    lastModified: '2024-01-11',
    classification: '绝密'
  }
]

// 设备列表模拟数据
const deviceList = [
  { id: '1', name: 'PC-001', type: '台式机' },
  { id: '2', name: 'LAPTOP-002', type: '笔记本' },
  { id: '3', name: 'SERVER-003', type: '服务器' }
]

// 员工列表模拟数据
const employeeList = [
  { id: '1', name: '张三', department: '技术部' },
  { id: '2', name: '李四', department: '市场部' },
  { id: '3', name: '王五', department: '财务部' }
]

// 桌面应用数据
const desktopAppsData = [
  {
    category: '聊天软件',
    icon: <MessageSquare className="w-4 h-4" />,
    apps: [
      { id: 'wechat', name: '微信', systems: ['Windows', 'Mac'], version: '3.9.0' },
      { id: 'qq', name: 'QQ', systems: ['Windows', 'Mac', 'Linux'], version: '9.7.0' },
      { id: 'dingtalk', name: '钉钉', systems: ['Windows', 'Mac'], version: '7.0.40' },
      { id: 'feishu', name: '飞书', systems: ['Windows', 'Mac'], version: '6.15.8' },
      { id: 'telegram', name: 'Telegram', systems: ['Windows', 'Mac', 'Linux'], version: '4.9.3' }
    ]
  },
  {
    category: '网盘软件',
    icon: <Cloud className="w-4 h-4" />,
    apps: [
      { id: 'baidupan', name: '百度网盘', systems: ['Windows', 'Mac'], version: '7.2.8' },
      { id: 'aliyundrive', name: '阿里云盘', systems: ['Windows', 'Mac'], version: '4.3.0' },
      { id: 'onedrive', name: 'OneDrive', systems: ['Windows', 'Mac'], version: '23.002' },
      { id: 'dropbox', name: 'Dropbox', systems: ['Windows', 'Mac', 'Linux'], version: '160.4.4592' },
      { id: '115', name: '115网盘', systems: ['Windows', 'Mac'], version: '2.0.5' }
    ]
  },
  {
    category: '云笔记软件',
    icon: <FileText className="w-4 h-4" />,
    apps: [
      { id: 'notion', name: 'Notion', systems: ['Windows', 'Mac'], version: '2.0.30' },
      { id: 'obsidian', name: 'Obsidian', systems: ['Windows', 'Mac', 'Linux'], version: '1.4.16' },
      { id: 'onenote', name: 'OneNote', systems: ['Windows', 'Mac'], version: '16.0.16' },
      { id: 'evernote', name: 'Evernote', systems: ['Windows', 'Mac'], version: '10.62.7' },
      { id: 'youdao', name: '有道云笔记', systems: ['Windows', 'Mac'], version: '7.2.6' }
    ]
  },
  {
    category: '云文档软件',
    icon: <FileSpreadsheet className="w-4 h-4" />,
    apps: [
      { id: 'tencent-docs', name: '腾讯文档', systems: ['Windows', 'Mac'], version: '2.2.46' },
      { id: 'yuque', name: '语雀', systems: ['Windows', 'Mac'], version: '2.3.2' },
      { id: 'shimo', name: '石墨文档', systems: ['Windows', 'Mac'], version: '3.4.0' },
      { id: 'jinshan-docs', name: '金山文档', systems: ['Windows', 'Mac'], version: '3.8.1' },
      { id: 'office365', name: 'Office 365', systems: ['Windows', 'Mac'], version: '16.0.16' }
    ]
  },
  {
    category: '文件传输工具',
    icon: <Send className="w-4 h-4" />,
    apps: [
      { id: 'filezilla', name: 'FileZilla', systems: ['Windows', 'Mac', 'Linux'], version: '3.66.1' },
      { id: 'winscp', name: 'WinSCP', systems: ['Windows'], version: '6.1.2' },
      { id: 'cyberduck', name: 'Cyberduck', systems: ['Windows', 'Mac'], version: '8.7.0' },
      { id: 'transmit', name: 'Transmit', systems: ['Mac'], version: '5.10.4' },
      { id: 'xftp', name: 'Xftp', systems: ['Windows'], version: '7.0.0' }
    ]
  },
  {
    category: 'AI聊天工具',
    icon: <Bot className="w-4 h-4" />,
    apps: [
      { id: 'chatgpt', name: 'ChatGPT', systems: ['Windows', 'Mac'], version: '1.2023.352' },
      { id: 'claude', name: 'Claude', systems: ['Windows', 'Mac'], version: '1.0.0' },
      { id: 'bard', name: 'Bard', systems: ['Windows', 'Mac'], version: '1.0.0' },
      { id: 'tongyi', name: '通义千问', systems: ['Windows', 'Mac'], version: '1.5.0' },
      { id: 'wenxin', name: '文心一言', systems: ['Windows', 'Mac'], version: '2.1.0' }
    ]
  },
  {
    category: 'AI创作工具',
    icon: <Palette className="w-4 h-4" />,
    apps: [
      { id: 'midjourney', name: 'Midjourney', systems: ['Windows', 'Mac'], version: '1.0.0' },
      { id: 'stable-diffusion', name: 'Stable Diffusion', systems: ['Windows', 'Mac', 'Linux'], version: '1.6.0' },
      { id: 'dall-e', name: 'DALL-E', systems: ['Windows', 'Mac'], version: '1.0.0' },
      { id: 'runway', name: 'Runway', systems: ['Windows', 'Mac'], version: '3.0.0' },
      { id: 'leonardo', name: 'Leonardo AI', systems: ['Windows', 'Mac'], version: '1.2.0' }
    ]
  }
]



// Web网站数据
const webSitesData = [
  {
    category: '聊天软件网页版',
    icon: <MessageSquare className="w-4 h-4" />,
    websites: [
      { id: 'wechat-web', name: '微信网页版', url: 'wx.qq.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'qq-web', name: 'QQ网页版', url: 'web.qq.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'dingtalk-web', name: '钉钉网页版', url: 'im.dingtalk.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'feishu-web', name: '飞书网页版', url: 'feishu.cn', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'slack-web', name: 'Slack网页版', url: 'slack.com', systems: ['Chrome', 'Firefox', 'Safari'] }
    ]
  },
  {
    category: '网盘网站',
    icon: <Cloud className="w-4 h-4" />,
    websites: [
      { id: 'baidu-pan', name: '百度网盘', url: 'pan.baidu.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'aliyun-drive', name: '阿里云盘', url: 'aliyundrive.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'onedrive-web', name: 'OneDrive', url: 'onedrive.live.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'dropbox-web', name: 'Dropbox', url: 'dropbox.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'google-drive', name: 'Google Drive', url: 'drive.google.com', systems: ['Chrome', 'Firefox', 'Safari'] }
    ]
  },
  {
    category: '云笔记网站',
    icon: <FileText className="w-4 h-4" />,
    websites: [
      { id: 'notion-web', name: 'Notion', url: 'notion.so', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'obsidian-web', name: 'Obsidian Publish', url: 'obsidian.md', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'onenote-web', name: 'OneNote Online', url: 'onenote.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'evernote-web', name: 'Evernote Web', url: 'evernote.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'youdao-web', name: '有道云笔记', url: 'note.youdao.com', systems: ['Chrome', 'Firefox', 'Safari'] }
    ]
  },
  {
    category: '云文档网站',
    icon: <FileSpreadsheet className="w-4 h-4" />,
    websites: [
      { id: 'tencent-docs-web', name: '腾讯文档', url: 'docs.qq.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'yuque-web', name: '语雀', url: 'yuque.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'shimo-web', name: '石墨文档', url: 'shimo.im', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'jinshan-docs-web', name: '金山文档', url: 'kdocs.cn', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'google-docs', name: 'Google Docs', url: 'docs.google.com', systems: ['Chrome', 'Firefox', 'Safari'] }
    ]
  },
  {
    category: '代码托管网站',
    icon: <Send className="w-4 h-4" />,
    websites: [
      { id: 'github', name: 'GitHub', url: 'github.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'gitlab', name: 'GitLab', url: 'gitlab.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'gitee', name: 'Gitee', url: 'gitee.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'coding', name:'Coding', url: 'coding.net', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'bitbucket', name: 'Bitbucket', url: 'bitbucket.org', systems: ['Chrome', 'Firefox', 'Safari'] }
    ]
  },
  {
    category: 'AI工具网站',
    icon: <Bot className="w-4 h-4" />,
    websites: [
      { id: 'chatgpt-web', name: 'ChatGPT', url: 'chat.openai.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'claude-web', name: 'Claude', url: 'claude.ai', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'bard-web', name: 'Bard', url: 'bard.google.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'tongyi-web', name: '通义千问', url: 'tongyi.aliyun.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'wenxin-web', name: '文心一言', url: 'yiyan.baidu.com', systems: ['Chrome', 'Firefox', 'Safari'] }
    ]
  },
  {
    category: '社交媒体网站',
    icon: <Palette className="w-4 h-4" />,
    websites: [
      { id: 'weibo', name: '新浪微博', url: 'weibo.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'zhihu', name: '知乎', url: 'zhihu.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'xiaohongshu', name: '小红书', url: 'xiaohongshu.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'douyin', name: '抖音网页版', url: 'douyin.com', systems: ['Chrome', 'Firefox', 'Safari'] },
      { id: 'bilibili', name: '哔哩哔哩', url: 'bilibili.com', systems: ['Chrome', 'Firefox', 'Safari'] }
    ]
  }
]

// 桌面应用穿梭框组件
const DesktopAppsTransfer: React.FC = () => {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const [searchValue, setSearchValue] = useState('')
  const [fineModeEnabled, setFineModeEnabled] = useState(false)
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['IM软件', '网盘软件', 'AI工具', '云笔记软件', '云文档软件'])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedApps, setSelectedApps] = useState<string[]>([])

  // 处理分类展开/收起
  const toggleCategory = (categoryName: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryName) 
        ? prev.filter(name => name !== categoryName)
        : [...prev, categoryName]
    )
  }

  // 处理分类选择
  const handleCategorySelect = (categoryName: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories(prev => [...prev, categoryName])
      // 同时选中该分类下的所有应用
      const categoryApps = desktopAppsData.find(cat => cat.category === categoryName)?.apps.map(app => app.id) || []
      setSelectedApps(prev => [...new Set([...prev, ...categoryApps])])
    } else {
      setSelectedCategories(prev => prev.filter(name => name !== categoryName))
      // 同时取消选中该分类下的所有应用
      const categoryApps = desktopAppsData.find(cat => cat.category === categoryName)?.apps.map(app => app.id) || []
      setSelectedApps(prev => prev.filter(id => !categoryApps.includes(id)))
    }
  }

  // 处理应用选择
  const handleAppSelect = (appId: string, checked: boolean) => {
    if (checked) {
      setSelectedApps(prev => [...prev, appId])
    } else {
      setSelectedApps(prev => prev.filter(id => id !== appId))
      // 如果取消选中应用，也要取消对应分类的选中状态
      const category = desktopAppsData.find(cat => cat.apps.some(app => app.id === appId))
      if (category) {
        setSelectedCategories(prev => prev.filter(name => name !== category.category))
      }
    }
  }

  // 全选功能
  const handleSelectAll = () => {
    const allAppIds = desktopAppsData.flatMap(cat => cat.apps.map(app => app.id))
    const allCategoryNames = desktopAppsData.map(cat => cat.category)
    setSelectedApps(allAppIds)
    setSelectedCategories(allCategoryNames)
  }

  // 清空选择
  const handleClearAll = () => {
    setSelectedApps([])
    setSelectedCategories([])
  }

  // 移动选中项到右侧
  const moveToSelected = () => {
    setSelectedKeys(prev => [...new Set([...prev, ...selectedApps])])
  }

  // 从右侧移除
  const removeFromSelected = (appId: string) => {
    setSelectedKeys(prev => prev.filter(id => id !== appId))
  }

  // 清空右侧
  const clearSelected = () => {
    setSelectedKeys([])
  }

  // 过滤应用（基于搜索）
  const getFilteredData = () => {
    if (!searchValue) return desktopAppsData
    
    return desktopAppsData.map(category => ({
      ...category,
      apps: category.apps.filter(app => 
        app.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        app.systems.some(system => system.toLowerCase().includes(searchValue.toLowerCase()))
      )
    })).filter(category => category.apps.length > 0)
  }

  const filteredData = getFilteredData()

  // 获取已选应用的详细信息
  const getSelectedAppDetails = () => {
    const allApps = desktopAppsData.flatMap(cat => 
      cat.apps.map(app => ({ ...app, category: cat.category }))
    )
    return selectedKeys.map(key => allApps.find(app => app.id === key)).filter(Boolean)
  }

  const selectedAppDetails = getSelectedAppDetails()

  // 按分类分组已选应用
  const groupedSelectedApps = selectedAppDetails.reduce((acc, app) => {
    if (!app) return acc
    if (!acc[app.category]) {
      acc[app.category] = []
    }
    acc[app.category].push(app)
    return acc
  }, {} as Record<string, any[]>)

  return (
    <div className="space-y-4">
      {/* 穿梭框 - 固定高度550px */}
      <div className="bg-white rounded-lg" style={{ padding: '20px' }}>
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">桌面应用选择</h4>
          <p className="text-xs text-gray-600">从左侧树形结构中选择需要管控的桌面应用</p>
        </div>
        
        {/* 搜索框 - 位于左侧框体上方且等宽 */}
        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <Input
              placeholder="搜索应用名称或系统"
              value={searchValue}
              onChange={setSearchValue}
              prefix={<Search className="w-4 h-4 text-gray-400" />}
              className="w-full"
            />
          </div>
          <div className="flex-1"></div> {/* 右侧占位 */}
        </div>
        
        <div className="flex gap-4" style={{ height: '550px' }}>
          {/* 左侧 - 树形结构 */}
          <div className="flex-1 border border-gray-200 rounded-lg">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
              <h5 className="text-sm font-medium text-gray-900">可选应用</h5>
              <div className="flex gap-2">
                <Button size="mini" onClick={handleSelectAll}>
                  全选
                </Button>
                <Button size="mini" onClick={handleClearAll}>
                  清空
                </Button>
              </div>
            </div>
            <div className="p-3 overflow-y-auto" style={{ height: 'calc(550px - 60px)' }}>
              {filteredData.map(category => {
                const isExpanded = expandedCategories.includes(category.category)
                const isCategorySelected = selectedCategories.includes(category.category)
                const categoryApps = category.apps
                const selectedAppsInCategory = categoryApps.filter(app => selectedApps.includes(app.id))
                const isIndeterminate = selectedAppsInCategory.length > 0 && selectedAppsInCategory.length < categoryApps.length
                
                return (
                  <div key={category.category} className="mb-2">
                    {/* 分类标题 */}
                    <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded">
                      <Checkbox
                        checked={isCategorySelected}
                        indeterminate={isIndeterminate}
                        onChange={(checked) => handleCategorySelect(category.category, checked)}
                      />
                      <button
                        onClick={() => toggleCategory(category.category)}
                        className="flex items-center gap-1 flex-1 text-left"
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-gray-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        )}
                        <span className="text-sm font-medium text-gray-900">{category.category}</span>
                        <span className="text-xs text-gray-500">({categoryApps.length})</span>
                      </button>
                    </div>
                    
                    {/* 分类下的应用 */}
                    {isExpanded && (
                      <div className="ml-6 space-y-1">
                        {categoryApps.map(app => (
                          <div key={app.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded">
                            <Checkbox
                              checked={selectedApps.includes(app.id)}
                              onChange={(checked) => handleAppSelect(app.id, checked)}
                            />
                            <Monitor className="w-4 h-4 text-gray-400" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <span className="text-sm">{app.name}</span>
                                <div className="flex gap-1">
                                  {app.systems.map((system: string) => (
                                    <span
                                      key={system}
                                      className={`text-xs px-1.5 py-0.5 rounded ${
                                        system === 'Windows' ? 'bg-blue-100 text-blue-700' :
                                        system === 'Mac' ? 'bg-gray-100 text-gray-700' :
                                        'bg-green-100 text-green-700'
                                      }`}
                                    >
                                      {system}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <span className="text-xs text-gray-500">v{app.version}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
          
          {/* 中间操作按钮 */}
          <div className="flex flex-col justify-center gap-2">
            <Button
              size="small"
              onClick={moveToSelected}
              disabled={selectedApps.length === 0}
            >
              &gt;
            </Button>
            <Button
              size="small"
              onClick={clearSelected}
              disabled={selectedKeys.length === 0}
            >
              &lt;&lt;
            </Button>
          </div>
          
          {/* 右侧 - 已选应用树形结构 */}
          <div className="flex-1 border border-gray-200 rounded-lg">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h5 className="text-sm font-medium text-gray-900">已选应用 ({selectedKeys.length})</h5>
            </div>
            <div className="p-3 overflow-y-auto" style={{ height: 'calc(550px - 60px)' }}>
              {Object.keys(groupedSelectedApps).length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <Monitor className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">暂无选中的应用</p>
                </div>
              ) : (
                Object.entries(groupedSelectedApps).map(([categoryName, apps]) => (
                  <div key={categoryName} className="mb-4">
                    {/* 分类标题 */}
                    <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                      <span className="text-sm font-medium text-blue-900">{categoryName}</span>
                      <span className="text-xs text-blue-600">({apps.length})</span>
                    </div>
                    
                    {/* 分类下的应用 */}
                    <div className="ml-2 mt-2 space-y-1">
                      {apps.map(app => (
                        <div key={app.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded group">
                          <Monitor className="w-4 h-4 text-gray-400" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">{app.name}</span>
                              <button
                                onClick={() => removeFromSelected(app.id)}
                                className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">v{app.version}</span>
                              <div className="flex gap-1">
                                {app.systems.map((system: string) => (
                                  <span
                                    key={system}
                                    className={`text-xs px-1.5 py-0.5 rounded ${
                                      system === 'Windows' ? 'bg-blue-100 text-blue-700' :
                                      system === 'Mac' ? 'bg-gray-100 text-gray-700' :
                                      'bg-green-100 text-green-700'
                                    }`}
                                  >
                                    {system}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>


    </div>
  )
}

// Web网站穿梭框组件
const WebSitesTransfer: React.FC<{
  mode: string
  selectedWebsites: string[]
  excludedWebsites: string[]
  onSelectedChange: (websites: string[]) => void
  onExcludedChange: (websites: string[]) => void
}> = ({ mode, selectedWebsites, excludedWebsites, onSelectedChange, onExcludedChange }) => {
  const [searchValue, setSearchValue] = useState('')
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['聊天软件网页版', '网盘网站'])

  // 处理分类展开/收起
  const toggleCategory = (categoryName: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryName) 
        ? prev.filter(name => name !== categoryName)
        : [...prev, categoryName]
    )
  }

  // 处理网站选择
  const handleWebsiteSelect = (websiteId: string, checked: boolean, isExcluded = false) => {
    if (isExcluded) {
      if (checked) {
        onExcludedChange([...excludedWebsites, websiteId])
      } else {
        onExcludedChange(excludedWebsites.filter(id => id !== websiteId))
      }
    } else {
      if (checked) {
        onSelectedChange([...selectedWebsites, websiteId])
      } else {
        onSelectedChange(selectedWebsites.filter(id => id !== websiteId))
      }
    }
  }

  // 处理分类选择
  const handleCategorySelect = (categoryName: string, checked: boolean, isExcluded = false) => {
    const category = webSitesData.find(cat => cat.category === categoryName)
    if (!category) return

    const categoryWebsiteIds = category.websites.map(website => website.id)
    
    if (isExcluded) {
      if (checked) {
        const newExcluded = [...excludedWebsites, ...categoryWebsiteIds.filter(id => !excludedWebsites.includes(id))]
        onExcludedChange(newExcluded)
      } else {
        onExcludedChange(excludedWebsites.filter(id => !categoryWebsiteIds.includes(id)))
      }
    } else {
      if (checked) {
        const newSelected = [...selectedWebsites, ...categoryWebsiteIds.filter(id => !selectedWebsites.includes(id))]
        onSelectedChange(newSelected)
      } else {
        onSelectedChange(selectedWebsites.filter(id => !categoryWebsiteIds.includes(id)))
      }
    }
  }

  // 移动到已选
  const moveToSelected = () => {
    const availableWebsites = webSitesData.flatMap(cat => cat.websites)
    const websitesToMove = availableWebsites
      .filter(website => 
        website.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        website.url.toLowerCase().includes(searchValue.toLowerCase())
      )
      .map(website => website.id)
      .filter(id => !selectedWebsites.includes(id))
    
    onSelectedChange([...selectedWebsites, ...websitesToMove])
  }

  // 清空已选
  const clearSelected = () => {
    if (mode === 'specific') {
      onSelectedChange([])
    } else {
      onExcludedChange([])
    }
  }

  // 从已选中移除
  const removeFromSelected = (websiteId: string, isExcluded = false) => {
    if (isExcluded) {
      onExcludedChange(excludedWebsites.filter(id => id !== websiteId))
    } else {
      onSelectedChange(selectedWebsites.filter(id => id !== websiteId))
    }
  }

  // 过滤网站数据
  const filteredWebSitesData = webSitesData.map(category => ({
    ...category,
    websites: category.websites.filter(website => 
      website.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      website.url.toLowerCase().includes(searchValue.toLowerCase()) ||
      website.systems.some(system => system.toLowerCase().includes(searchValue.toLowerCase()))
    )
  })).filter(category => category.websites.length > 0)

  // 获取已选网站的分组数据
  const currentList = mode === 'specific' ? selectedWebsites : excludedWebsites
  const groupedSelectedWebsites = currentList.reduce((acc, websiteId) => {
    const website = webSitesData.flatMap(cat => cat.websites).find(w => w.id === websiteId)
    if (website) {
      const category = webSitesData.find(cat => cat.websites.some(w => w.id === websiteId))
      if (category) {
        if (!acc[category.category]) {
          acc[category.category] = []
        }
        acc[category.category].push(website)
      }
    }
    return acc
  }, {} as Record<string, any[]>)

  const isExcludedMode = mode === 'all'
  const currentWebsites = isExcludedMode ? excludedWebsites : selectedWebsites
  const title = isExcludedMode ? '排除网站' : '管控网站'

  return (
    <div className="space-y-4" style={{ padding: '20px' }}>
      {/* 搜索框 */}
      <div className="w-1/2">
        <Input
          placeholder="搜索网站名称、URL或浏览器"
          value={searchValue}
          onChange={setSearchValue}
          prefix={<Search className="w-4 h-4 text-gray-400" />}
          className="w-full"
        />
      </div>

      {/* 穿梭框 */}
      <div className="flex gap-4" style={{ height: '550px' }}>
        {/* 左侧 - 可选网站树形结构 */}
        <div className="flex-1 border border-gray-200 rounded-lg">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h5 className="text-sm font-medium text-gray-900">可选网站</h5>
              <Button size="small" onClick={() => {
                const allWebsiteIds = filteredWebSitesData.flatMap(cat => cat.websites.map(w => w.id))
                if (isExcludedMode) {
                  onExcludedChange([...excludedWebsites, ...allWebsiteIds.filter(id => !excludedWebsites.includes(id))])
                } else {
                  onSelectedChange([...selectedWebsites, ...allWebsiteIds.filter(id => !selectedWebsites.includes(id))])
                }
              }}>
                全选
              </Button>
            </div>
          </div>
          <div className="p-3 overflow-y-auto" style={{ height: 'calc(550px - 60px)' }}>
            {filteredWebSitesData.map(category => {
              const isExpanded = expandedCategories.includes(category.category)
              const categoryWebsites = category.websites
              const selectedWebsitesInCategory = categoryWebsites.filter(website => currentWebsites.includes(website.id))
              const isCategorySelected = selectedWebsitesInCategory.length === categoryWebsites.length && categoryWebsites.length > 0
              const isIndeterminate = selectedWebsitesInCategory.length > 0 && selectedWebsitesInCategory.length < categoryWebsites.length
              
              return (
                <div key={category.category} className="mb-2">
                  {/* 分类标题 */}
                  <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded">
                    <Checkbox
                      checked={isCategorySelected}
                      indeterminate={isIndeterminate}
                      onChange={(checked) => handleCategorySelect(category.category, checked, isExcludedMode)}
                    />
                    <button
                      onClick={() => toggleCategory(category.category)}
                      className="flex items-center gap-1 flex-1 text-left"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      )}
                      <span className="text-sm font-medium text-gray-900">{category.category}</span>
                      <span className="text-xs text-gray-500">({categoryWebsites.length})</span>
                    </button>
                  </div>
                  
                  {/* 分类下的网站 */}
                  {isExpanded && (
                    <div className="ml-6 space-y-1">
                      {categoryWebsites.map(website => (
                        <div key={website.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded">
                          <Checkbox
                            checked={currentWebsites.includes(website.id)}
                            onChange={(checked) => handleWebsiteSelect(website.id, checked, isExcludedMode)}
                          />
                          <Wifi className="w-4 h-4 text-gray-400" />
                          <div className="flex-1">
                            <div className="text-sm">{website.name}</div>
                            <span className="text-xs text-gray-500">{website.url}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
        
        {/* 中间操作按钮 */}
        <div className="flex flex-col justify-center gap-2">
          <Button
            size="small"
            onClick={moveToSelected}
            disabled={filteredWebSitesData.length === 0}
          >
            &gt;
          </Button>
          <Button
            size="small"
            onClick={clearSelected}
            disabled={currentWebsites.length === 0}
          >
            &lt;&lt;
          </Button>
        </div>
        
        {/* 右侧 - 已选网站树形结构 */}
        <div className="flex-1 border border-gray-200 rounded-lg">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
            <h5 className="text-sm font-medium text-gray-900">{title} ({currentWebsites.length})</h5>
          </div>
          <div className="p-3 overflow-y-auto" style={{ height: 'calc(550px - 60px)' }}>
            {Object.keys(groupedSelectedWebsites).length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <Wifi className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">暂无{isExcludedMode ? '排除' : '选中'}的网站</p>
              </div>
            ) : (
              Object.entries(groupedSelectedWebsites).map(([categoryName, websites]) => (
                <div key={categoryName} className="mb-4">
                  {/* 分类标题 */}
                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                    <span className="text-sm font-medium text-blue-900">{categoryName}</span>
                    <span className="text-xs text-blue-600">({websites.length})</span>
                  </div>
                  
                  {/* 分类下的网站 */}
                  <div className="ml-2 mt-2 space-y-1">
                    {websites.map(website => (
                      <div key={website.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded group">
                        <Wifi className="w-4 h-4 text-gray-400" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">{website.name}</span>
                            <button
                              onClick={() => removeFromSelected(website.id, isExcludedMode)}
                              className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="text-xs text-gray-500">{website.url}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// 邮件服务商穿梭框组件
interface EmailProvidersTransferProps {
  mode: 'all' | 'specific'
  selectedProviders: string[]
  excludedProviders: string[]
  onSelectedChange: (providers: string[]) => void
  onExcludedChange: (providers: string[]) => void
  emailProvidersData: any[]
}

const EmailProvidersTransfer: React.FC<EmailProvidersTransferProps> = ({
  mode,
  selectedProviders,
  excludedProviders,
  onSelectedChange,
  onExcludedChange,
  emailProvidersData
}) => {
  const [searchValue, setSearchValue] = useState('')
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['企业邮箱'])
  
  const isExcludedMode = mode === 'all'
  const currentProviders = isExcludedMode ? excludedProviders : selectedProviders
  const title = isExcludedMode ? '排除邮件服务商' : '选择邮件服务商'
  
  // 处理分类展开/收起
  const toggleCategory = (categoryName: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryName) 
        ? prev.filter(name => name !== categoryName)
        : [...prev, categoryName]
    )
  }
  
  // 添加到已选
  const addToSelected = (providerId: string) => {
    if (isExcludedMode) {
      if (!excludedProviders.includes(providerId)) {
        onExcludedChange([...excludedProviders, providerId])
      }
    } else {
      if (!selectedProviders.includes(providerId)) {
        onSelectedChange([...selectedProviders, providerId])
      }
    }
  }
  
  // 移动所有到已选
  const moveAllToSelected = () => {
    const allProviderIds = emailProvidersData.flatMap(cat => cat.providers.map(p => p.id))
    if (isExcludedMode) {
      onExcludedChange(allProviderIds)
    } else {
      onSelectedChange(allProviderIds)
    }
  }
  
  // 清空已选
  const clearSelected = () => {
    if (isExcludedMode) {
      onExcludedChange([])
    } else {
      onSelectedChange([])
    }
  }
  
  // 从已选中移除
  const removeFromSelected = (providerId: string) => {
    if (isExcludedMode) {
      onExcludedChange(excludedProviders.filter(id => id !== providerId))
    } else {
      onSelectedChange(selectedProviders.filter(id => id !== providerId))
    }
  }
  
  // 过滤邮件服务商数据
  const filteredData = emailProvidersData.map(category => ({
    ...category,
    providers: category.providers.filter(provider => 
      provider.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      provider.domain.toLowerCase().includes(searchValue.toLowerCase()) ||
      provider.type.toLowerCase().includes(searchValue.toLowerCase())
    )
  })).filter(category => category.providers.length > 0)
  
  // 获取已选邮件服务商的分组数据
  const groupedSelectedProviders = currentProviders.reduce((acc, providerId) => {
    const provider = emailProvidersData.flatMap(cat => cat.providers).find(p => p.id === providerId)
    if (provider) {
      const category = emailProvidersData.find(cat => cat.providers.some(p => p.id === providerId))
      if (category) {
        const selectedInCategory = category.providers.filter(p => 
          currentProviders.includes(p.id)
        )
        if (selectedInCategory.length > 0) {
          acc[category.category] = selectedInCategory
        }
      }
    }
    return acc
  }, {} as Record<string, any[]>)
  
  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <div className="flex" style={{ height: '550px' }}>
        {/* 左侧 - 可选邮件服务商树形结构 */}
        <div className="flex-1 border-r border-gray-200">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
            <h5 className="text-sm font-medium text-gray-900">可选邮件服务商</h5>
          </div>
          
          {/* 搜索框 */}
          <div className="p-3 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="搜索邮件服务商..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {/* 邮件服务商树形结构 */}
          <div className="p-3 overflow-y-auto" style={{ height: 'calc(550px - 120px)' }}>
            {filteredData.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <Search className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">未找到匹配的邮件服务商</p>
              </div>
            ) : (
              filteredData.map(category => (
                <div key={category.category} className="mb-4">
                  {/* 分类标题 */}
                  <div 
                    className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                    onClick={() => toggleCategory(category.category)}
                  >
                    {expandedCategories.includes(category.category) ? (
                      <ChevronDown className="w-4 h-4 text-gray-500" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-500" />
                    )}
                    {category.icon}
                    <span className="text-sm font-medium text-gray-900">{category.category}</span>
                    <span className="text-xs text-gray-500">({category.providers.length})</span>
                  </div>
                  
                  {/* 分类下的邮件服务商 */}
                  {expandedCategories.includes(category.category) && (
                    <div className="ml-6 mt-2 space-y-1">
                      {category.providers.map(provider => {
                        const isSelected = currentProviders.includes(provider.id)
                        return (
                          <div 
                            key={provider.id} 
                            className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
                              isSelected ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                            }`}
                            onClick={() => {
                              if (isSelected) {
                                removeFromSelected(provider.id)
                              } else {
                                addToSelected(provider.id)
                              }
                            }}
                          >
                            <Mail className="w-4 h-4 text-gray-400" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{provider.name}</span>
                                {isSelected && (
                                  <Check className="w-4 h-4 text-blue-600" />
                                )}
                              </div>
                              <div className="text-xs text-gray-500">{provider.domain}</div>
                              <div className="text-xs text-gray-400">{provider.type}</div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* 中间操作按钮 */}
        <div className="w-16 flex flex-col items-center justify-center gap-2 bg-gray-50 border-r border-gray-200">
          <Button
            size="small"
            onClick={moveAllToSelected}
            className="w-8 h-8 p-0 flex items-center justify-center"
            disabled={currentProviders.length === emailProvidersData.flatMap(c => c.providers).length}
          >
            &gt;&gt;
          </Button>
          <Button
            size="small"
            onClick={clearSelected}
            className="w-8 h-8 p-0 flex items-center justify-center"
            disabled={currentProviders.length === 0}
          >
            &lt;&lt;
          </Button>
        </div>
        
        {/* 右侧 - 已选邮件服务商树形结构 */}
        <div className="flex-1 border border-gray-200 rounded-lg">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
            <h5 className="text-sm font-medium text-gray-900">{title} ({currentProviders.length})</h5>
          </div>
          <div className="p-3 overflow-y-auto" style={{ height: 'calc(550px - 60px)' }}>
            {Object.keys(groupedSelectedProviders).length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <Mail className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">暂无{isExcludedMode ? '排除' : '选中'}的邮件服务商</p>
              </div>
            ) : (
              Object.entries(groupedSelectedProviders).map(([categoryName, providers]) => (
                <div key={categoryName} className="mb-4">
                  {/* 分类标题 */}
                  <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                    <span className="text-sm font-medium text-blue-900">{categoryName}</span>
                    <span className="text-xs text-blue-600">({providers.length})</span>
                  </div>
                  
                  {/* 分类下的邮件服务商 */}
                  <div className="ml-2 mt-2 space-y-1">
                    {providers.map(provider => (
                      <div key={provider.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded group">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">{provider.name}</span>
                            <button
                              onClick={() => removeFromSelected(provider.id)}
                              className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="text-xs text-gray-500">{provider.domain}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}




const PolicyCreatePage: React.FC = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  
  // 步骤状态管理
  const [currentStep, setCurrentStep] = useState(0) // 0: 配置, 1: 确认, 2: 评估
  
  // 表单数据状态
  const [formData, setFormData] = useState({
    template: 'empty',
    name: '',
    description: '',
    priority: 50,
    transferMethods: [],
    contentRules: [],
    action: 'allow',
    targetType: 'device',
    targets: [],
    excludeTargets: [],
    blockNotification: false
  })
  
  // 其他状态
  const [selectedTemplate, setSelectedTemplate] = useState<any>(policyTemplates.find(t => t.value === 'empty'))
  const [transferTargetKeys, setTransferTargetKeys] = useState<string[]>([])

  const [ruleNameFilter, setRuleNameFilter] = useState('')
  const [isAddingRule, setIsAddingRule] = useState(false)
  const [ruleDrawerVisible, setRuleDrawerVisible] = useState(false)
  const [editingRule, setEditingRule] = useState(null)
  
  // Tab相关状态
  const [activeTab, setActiveTab] = useState('external-storage')
  const [externalStorageEnabled, setExternalStorageEnabled] = useState(false)
  const [filePrintingEnabled, setFilePrintingEnabled] = useState(false)
  const [desktopAppsEnabled, setDesktopAppsEnabled] = useState(false)
  const [webSitesEnabled, setWebSitesEnabled] = useState(false)

  const [selectedSystems, setSelectedSystems] = useState<string[]>([])
  const [tabConfigs, setTabConfigs] = useState<Record<string, any>>({})
  
  // Web网站相关状态
  const [webControlMode, setWebControlMode] = useState('all') // 'all' 或 'specific'
  const [selectedWebsites, setSelectedWebsites] = useState<string[]>([])
  const [excludedWebsites, setExcludedWebsites] = useState<string[]>([])
  const [showExcludeWebsites, setShowExcludeWebsites] = useState(false)
  const [excludeWebsiteSearchTerm, setExcludeWebsiteSearchTerm] = useState('')
  const [showExcludeWebsiteModal, setShowExcludeWebsiteModal] = useState(false)
  const [excludedWebsitesList, setExcludedWebsitesList] = useState<Array<{id: string, name: string, modifiedTime: string}>>([])

  

  
  // 剪贴板相关状态

  // 管控动作相关状态
  const [controlActionsEnabled, setControlActionsEnabled] = useState({
    'desktop-apps': {
      fileTransfer: true,  // 文件外发默认开启且不可关闭
      clipboardCopy: false,  // 剪贴板复制默认关闭
      clipboardPaste: false  // 剪贴板粘贴默认关闭
    },
    'web-sites': {
      fileTransfer: true,  // 文件外发默认开启且不可关闭
      clipboardCopy: false,  // 剪贴板复制默认关闭
      clipboardPaste: false,  // 剪贴板粘贴默认关闭
      fileUpload: false,  // 文件上传默认关闭
      fileDownload: false  // 文件下载默认关闭
    }
  })
  
  // 处理管控动作开关
  const handleControlActionToggle = (tabKey: string, actionType: string, checked: boolean) => {
    setControlActionsEnabled(prev => ({
      ...prev,
      [tabKey]: {
        ...prev[tabKey],
        [actionType]: checked
      }
    }))
  }
  
  // 抽屉相关状态
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [drawerContent, setDrawerContent] = useState<{
    title: string
    content: React.ReactNode
    type: string
  } | null>(null)
  
  // 处理返回
  const handleBack = () => {
    navigate(-1)
  }
  
  // 处理抽屉打开
  const handleOpenDrawer = (title: string, content: React.ReactNode, type: string) => {
    setDrawerContent({ title, content, type })
    setDrawerVisible(true)
  }
  
  // 处理抽屉关闭
  const handleCloseDrawer = () => {
    setDrawerVisible(false)
    setDrawerContent(null)
  }
  
  // 处理下一步
  const handleNext = () => {
    if (currentStep === 0) {
      // 第一步：配置 -> 确认
      form.validate().then(() => {
        setCurrentStep(1)
      }).catch((errors) => {
        console.log('表单验证失败:', errors)
      })
    } else if (currentStep === 1) {
      // 第二步：确认 -> 评估
      setCurrentStep(2)
    } else if (currentStep === 2) {
      // 第三步：完成创建
      console.log('策略创建完成:', formData)
      // 这里可以添加最终提交逻辑
      navigate('/policy-config')
    }
  }
  
  // 处理上一步
  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }
  
  // 处理穿梭框变化
  const handleTransferChange = (newTargetKeys: string[]) => {
    setTransferTargetKeys(newTargetKeys)
    // 更新表单数据
    setFormData(prev => ({
      ...prev,
      transferMethods: newTargetKeys
    }))
  }
  
  // 自定义穿梭框渲染
  const renderTransferItem = (item: any) => {
    if (item.isGroup) {
      return (
        <div className="flex items-center gap-2 font-semibold text-gray-800 py-1">
          {item.icon}
          <span>{item.title}</span>
        </div>
      )
    }
    
    if (item.isSubGroup) {
      return (
        <div className="flex items-center gap-2 font-medium text-gray-700 py-1">
          {item.icon}
          <span>{item.title}</span>
        </div>
      )
    }
    
    return (
      <div className="flex items-center gap-2 py-1">
        {item.icon}
        <span className="text-gray-600">{item.title}</span>

      </div>
    )
  }
  

  
  // 处理终端通道开关
  const handleExternalStorageToggle = (checked: boolean) => {
    setExternalStorageEnabled(checked)
    setTabConfigs(prev => ({
      ...prev,
      'external-storage': { enabled: checked }
    }))
  }
  
  // 处理文件打印开关
  const handleFilePrintingToggle = (checked: boolean) => {
    setFilePrintingEnabled(checked)
    setTabConfigs(prev => ({
      ...prev,
      'external-storage': { 
        ...prev['external-storage'],
        filePrinting: { enabled: checked, systems: selectedSystems }
      }
    }))
  }
  
  // 处理系统选择
  const handleSystemsChange = (systems: string[]) => {
    setSelectedSystems(systems)
    setTabConfigs(prev => ({
      ...prev,
      'external-storage': { 
        ...prev['external-storage'],
        filePrinting: { enabled: filePrintingEnabled, systems }
      }
    }))
  }
  
  // 处理桌面应用开关
  const handleDesktopAppsToggle = (checked: boolean) => {
    setDesktopAppsEnabled(checked)
    setTabConfigs(prev => ({
      ...prev,
      'desktop-apps': { enabled: checked }
    }))
  }
  
  // 处理Web网站开关
  const handleWebSitesToggle = (checked: boolean) => {
    setWebSitesEnabled(checked)
    setTabConfigs(prev => ({
      ...prev,
      'web-sites': { enabled: checked }
    }))
  }
  

  
  // 邮件相关状态
  const [emailEnabled, setEmailEnabled] = useState(false)
  const [emailFineModeEnabled, setEmailFineModeEnabled] = useState(false)
  
  // 精细化管控相关状态
  const [fineModeEnabled, setFineModeEnabled] = useState(false)
  const [selectedEmailProviders, setSelectedEmailProviders] = useState<string[]>([])
  const [excludedEmailProviders, setExcludedEmailProviders] = useState<string[]>([])
  const [emailControlMode, setEmailControlMode] = useState<'all' | 'specific'>('all')
  const [showExcludeEmailProviders, setShowExcludeEmailProviders] = useState(false)
  const [emailWhitelist, setEmailWhitelist] = useState<Array<{id: string, email: string, modifiedTime: string}>>([])
  const [showEmailWhitelistModal, setShowEmailWhitelistModal] = useState(false)
  const [newWhitelistEmail, setNewWhitelistEmail] = useState('')
  const [newExcludeWebsite, setNewExcludeWebsite] = useState('')

  // 邮件服务商数据
  const emailProvidersData = [
    {
      category: '企业邮箱',
      icon: <Mail className="w-4 h-4" />,
      providers: [
        { id: 'outlook', name: 'Microsoft Outlook', domain: 'outlook.com', type: '客户端/网页' },
        { id: 'exchange', name: 'Microsoft Exchange', domain: 'exchange.com', type: '企业服务' },
        { id: 'gmail-business', name: 'Gmail for Business', domain: 'gmail.com', type: '企业服务' },
        { id: 'tencent-exmail', name: '腾讯企业邮箱', domain: 'exmail.qq.com', type: '企业服务' },
        { id: 'alibaba-mail', name: '阿里云邮箱', domain: 'aliyun.com', type: '企业服务' },
        { id: 'netease-qiye', name: '网易企业邮箱', domain: 'qiye.163.com', type: '企业服务' }
      ]
    },
    {
      category: '个人邮箱',
      icon: <Mail className="w-4 h-4" />,
      providers: [
        { id: 'gmail', name: 'Gmail', domain: 'gmail.com', type: '网页/客户端' },
        { id: 'qq-mail', name: 'QQ邮箱', domain: 'qq.com', type: '网页/客户端' },
        { id: '163-mail', name: '网易163邮箱', domain: '163.com', type: '网页/客户端' },
        { id: '126-mail', name: '网易126邮箱', domain: '126.com', type: '网页/客户端' },
        { id: 'sina-mail', name: '新浪邮箱', domain: 'sina.com', type: '网页/客户端' },
        { id: 'sohu-mail', name: '搜狐邮箱', domain: 'sohu.com', type: '网页/客户端' }
      ]
    },
    {
      category: '邮件客户端',
      icon: <Monitor className="w-4 h-4" />,
      providers: [
        { id: 'thunderbird', name: 'Mozilla Thunderbird', domain: 'thunderbird.net', type: '客户端' },
        { id: 'foxmail', name: 'Foxmail', domain: 'foxmail.com', type: '客户端' },
        { id: 'outlook-client', name: 'Outlook客户端', domain: 'outlook.com', type: '客户端' },
        { id: 'apple-mail', name: 'Apple Mail', domain: 'icloud.com', type: '客户端' }
      ]
    }
  ]

  // 处理邮件开关
  const handleEmailToggle = (checked: boolean) => {
    setEmailEnabled(checked)
    setTabConfigs(prev => ({
      ...prev,
      'email': { enabled: checked }
    }))
  }

  // 处理邮件控制模式切换
  const handleEmailControlModeChange = (mode: 'all' | 'specific') => {
    setEmailControlMode(mode)
  }

  // 添加邮箱到白名单
  const handleAddEmailToWhitelist = () => {
    if (newWhitelistEmail.trim()) {
      const newEntry = {
        id: Date.now().toString(),
        email: newWhitelistEmail.trim(),
        modifiedTime: new Date().toLocaleString('zh-CN')
      }
      setEmailWhitelist(prev => [...prev, newEntry])
      setNewWhitelistEmail('')
      setShowEmailWhitelistModal(false)
    }
  }
  
  // 添加排除网站
  const handleAddExcludeWebsite = () => {
    if (newExcludeWebsite.trim()) {
      const newEntry = {
        id: Date.now().toString(),
        name: newExcludeWebsite.trim(),
        modifiedTime: new Date().toLocaleString('zh-CN')
      }
      setExcludedWebsitesList(prev => [...prev, newEntry])
      setNewExcludeWebsite('')
      setShowExcludeWebsiteModal(false)
    }
  }

  // 删除白名单邮箱
  const handleRemoveEmailFromWhitelist = (id: string) => {
    setEmailWhitelist(prev => prev.filter(item => item.id !== id))
  }
  
  // 删除排除网站
  const handleRemoveExcludedWebsite = (id: string) => {
    setExcludedWebsitesList(prev => prev.filter(item => item.id !== id))
  }
  
  // 过滤排除网站列表
  const filteredExcludedWebsites = excludedWebsitesList.filter(website => 
    website.name.toLowerCase().includes(excludeWebsiteSearchTerm.toLowerCase())
  )
  
  // 检查tab是否已配置
  const isTabConfigured = (tabKey: string) => {
    switch (tabKey) {
      case 'external-storage':
        return externalStorageEnabled || (filePrintingEnabled && selectedSystems.length > 0)
      case 'desktop-apps':
        // 检查桌面应用开关是否开启
        return desktopAppsEnabled
      case 'web-sites':
        // 检查Web网站开关是否开启，以及Web网站配置
        if (!webSitesEnabled) return false
        if (webControlMode === 'specific') {
          return selectedWebsites.length > 0
        } else if (webControlMode === 'all') {
          return showExcludeWebsites ? excludedWebsites.length > 0 : true
        }
        return false

      case 'email':
        // 检查邮件开关是否开启
        return emailEnabled
      case 'mobile-device':
        // 这些tab暂时没有具体配置，返回false
        return false
      default:
        return false
    }
  }

  // 获取tab标题（带配置状态标识）
  const getTabTitle = (tab: any) => {
    const isConfigured = isTabConfigured(tab.key)
    return (
      <div className="flex items-center gap-2">
        {tab.icon}
        <span>{tab.title}</span>
        <span className={`text-xs px-2 py-1 rounded-full ${
          isConfigured 
            ? 'bg-green-100 text-green-700 border border-green-200' 
            : 'bg-gray-100 text-gray-600 border border-gray-200'
        }`}>
          {isConfigured ? '已配置' : '未配置'}
        </span>
      </div>
    )
  }
  

  
  // 过滤敏感数据规则
  const filteredSensitiveDataRules = sensitiveDataRules.filter(rule => 
    rule.name.toLowerCase().includes(ruleNameFilter.toLowerCase())
  )
  
  // 处理规则保存
  const handleRuleSave = (ruleData: any) => {
    console.log('保存规则:', ruleData)
    // 这里可以添加保存规则到后端的逻辑
    // 暂时添加到本地状态
    const newRule = {
      id: Date.now().toString(),
      name: ruleData.name,
      ruleType: '自定义',
      lastModified: new Date().toLocaleDateString(),
      classification: ruleData.classification || '内部'
    }
    // 可以添加到sensitiveDataRules数组中
    setRuleDrawerVisible(false)
    setEditingRule(null)
  }
  
  // 处理规则抽屉关闭
  const handleRuleDrawerClose = () => {
    setRuleDrawerVisible(false)
    setEditingRule(null)
  }
  
  // 模拟分类数据
  const classifications = [
    { id: '1', name: '公开', level: 'L1', description: '公开信息' },
    { id: '2', name: '内部', level: 'L2', description: '内部信息' },
    { id: '3', name: '机密', level: 'L3', description: '机密信息' },
    { id: '4', name: '绝密', level: 'L4', description: '绝密信息' }
  ]
  
  // 滚动到指定区域
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
  
  // 渲染配置汇总页面
  const renderConfigSummary = () => {
    const selectedTemplate = policyTemplates.find(t => t.value === formData.template)
    const selectedTransferMethods = transferMethods.filter(method => 
      formData.transferMethods.includes(method.value)
    )
    const selectedContentRules = sensitiveDataRules.filter(rule => 
      formData.contentRules.includes(rule.id)
    )
    
    return (
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-blue-900 mb-6 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2" />
            配置信息确认
          </h3>
          
          {/* 策略通用信息 */}
          <div className="mb-4">
            <h4 className="text-base font-medium text-gray-800 mb-2 flex items-center">
              <FileText className="w-4 h-4 mr-2 text-blue-500" />
              策略通用信息
            </h4>
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <div className="text-xs text-gray-500">策略模板</div>
                  <div className="text-sm font-medium text-gray-900 truncate">{selectedTemplate?.label || '未选择'}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-gray-500">策略名称</div>
                  <div className="text-sm font-medium text-gray-900 truncate">{formData.name || '未填写'}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-gray-500">优先级</div>
                  <div className="text-sm font-medium text-gray-900">{formData.priority}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-gray-500">处置方式</div>
                  <div className={`text-sm font-medium px-2 py-1 rounded text-center ${
                    formData.action === 'allow' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {formData.action === 'allow' ? '放行' : '阻断'}
                  </div>
                </div>
              </div>
              {formData.description && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="text-xs text-gray-500 mb-1">策略描述</div>
                  <div className="text-sm text-gray-700">{formData.description}</div>
                </div>
              )}
            </div>
          </div>
          
          {/* 外发方式和外发内容 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
            {/* 外发方式 */}
            <div>
              <h4 className="text-base font-medium text-gray-800 mb-2 flex items-center">
                <Send className="w-4 h-4 mr-2 text-green-500" />
                外发方式
              </h4>
              <div className="bg-white rounded-lg border border-gray-200 p-3">
                {selectedTransferMethods.length > 0 ? (
                  <div className="space-y-1">
                    {selectedTransferMethods.map(method => (
                      <div key={method.value} className="flex items-center justify-between py-1 px-2 bg-gray-50 rounded text-sm">
                        <span className="font-medium text-gray-800">{method.label}</span>
                        <span className="text-xs text-gray-500">外发通道</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-gray-500 text-center py-2 text-sm">未选择任何外发方式</div>
                )}
              </div>
            </div>
            
            {/* 外发内容 */}
            <div>
              <h4 className="text-base font-medium text-gray-800 mb-2 flex items-center">
                <Shield className="w-4 h-4 mr-2 text-orange-500" />
                外发内容（敏感数据规则）
              </h4>
              <div className="bg-white rounded-lg border border-gray-200 p-3">
                {selectedContentRules.length > 0 ? (
                  <div className="space-y-1">
                    {selectedContentRules.map(rule => (
                      <div key={rule.id} className="flex items-center justify-between py-1 px-2 bg-gray-50 rounded text-sm">
                        <span className="font-medium text-gray-800 truncate">{rule.name}</span>
                        <span className="text-xs text-gray-500 ml-2">{rule.category}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-gray-500 text-center py-2 text-sm">未选择任何敏感数据规则</div>
                )}
              </div>
            </div>
          </div>
          
          {/* 生效对象 */}
          <div className="mb-4">
            <h4 className="text-base font-medium text-gray-800 mb-2 flex items-center">
              <Users className="w-4 h-4 mr-2 text-purple-500" />
              生效对象
            </h4>
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <div className="text-xs text-gray-500">对象类型</div>
                  <div className="text-sm font-medium text-gray-900">
                    {formData.targetType === 'device' ? '设备' : '员工'}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-gray-500">目标数量</div>
                  <div className="text-sm font-medium text-gray-900">
                    {formData.targets.length > 0 ? `${formData.targets.length}个` : '未选择'}
                  </div>
                </div>
                {formData.excludeTargets.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">排除目标</div>
                    <div className="text-sm font-medium text-gray-900">{formData.excludeTargets.length}个</div>
                  </div>
                )}
              </div>
              {formData.action === 'block' && formData.blockNotification && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    <span className="text-sm text-orange-700 font-medium">已启用桌面应用阻断限制提醒</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div 
          className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow duration-200"
          onClick={() => handleOpenDrawer(
            '配置确认提醒',
            `**重要提醒：**\n\n请仔细确认以上配置信息，确认无误后，点击"下一步"进行智能评估。\n\n**系统将进行以下操作：**\n• 分析策略影响范围和风险等级\n• 评估对业务流程的潜在影响\n• 提供个性化的优化建议\n• 预测策略生效后的事件数量\n\n**如需修改配置：**\n• 点击"返回修改"按钮\n• 重新调整策略参数\n• 确保配置符合业务需求`,
            'info'
          )}
        >
          <h4 className="font-medium text-yellow-800 mb-2 flex items-center">
            <AlertTriangle className="w-4 h-4 mr-2" />
            请仔细确认以上配置信息
          </h4>
          <p className="text-yellow-700 text-sm">
            确认无误后，点击"下一步"进行智能评估，系统将分析策略影响并提供优化建议。如需修改，请点击"返回修改"。
          </p>
        </div>
      </div>
    )
  }
  
  // 渲染智能评估页面
  const renderSmartAssessment = () => {
    const selectedTransferMethods = transferMethods.filter(method => 
      formData.transferMethods.includes(method.value)
    )
    const selectedContentRules = sensitiveDataRules.filter(rule => 
      formData.contentRules.includes(rule.id)
    )
    
    // 模拟智能评估结果
    const assessmentResult = {
      impactLevel: formData.action === 'block' ? 'high' : 'low',
      affectedUsers: Math.floor(Math.random() * 50) + 10,
      expectedEvents: Math.floor(Math.random() * 100) + 20,
      optimizations: [
        {
          type: 'warning',
          title: '策略覆盖范围建议',
          description: formData.action === 'block' 
            ? '当前阻断策略可能影响正常业务流程，建议先在小范围内测试'
            : '当前放行策略相对宽松，建议加强敏感数据监控'
        },
        {
          type: 'info',
          title: '优先级建议',
          description: formData.priority > 70 
            ? '当前优先级较高，可能与其他策略产生冲突，建议检查策略优先级设置'
            : '当前优先级适中，符合一般业务需求'
        }
      ]
    }
    
    return (
      <div className="space-y-6">
        {/* 策略影响评估 */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-slate-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-800">策略影响评估</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div 
              className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow duration-200"
              onClick={() => handleOpenDrawer(
                '影响用户数评估',
                `**预计影响用户数：${assessmentResult.affectedUsers}人**\n\n**评估说明：**\n• 基于当前策略配置的生效对象范围\n• 考虑了策略的传输方式覆盖范围\n• 包含直接影响和间接影响的用户\n\n**影响分析：**\n• 直接影响：策略直接作用的目标用户\n• 间接影响：可能受到策略限制的协作用户\n• 业务影响：可能需要调整工作流程的用户\n\n**建议：**\n• 在策略生效前通知相关用户\n• 提供替代方案和操作指导\n• 监控策略生效后的用户反馈`,
                'assessment'
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <Users className="w-5 h-5 text-slate-500" />
                <div className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">用户</div>
              </div>
              <div className="text-2xl font-bold text-slate-700 mb-1">
                {assessmentResult.affectedUsers}
              </div>
              <div className="text-sm text-slate-500">预计影响用户数</div>
            </div>
            <div 
              className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow duration-200"
              onClick={() => handleOpenDrawer(
                '事件上报数预测',
                `**预计事件上报数：${assessmentResult.expectedEvents}次/天**\n\n**预测依据：**\n• 历史同类策略的事件触发频率\n• 当前用户群体的行为模式分析\n• 策略覆盖的传输方式活跃度\n\n**事件类型分布：**\n• 审计事件：约占70%，记录用户操作行为\n• 阻断事件：约占20%，策略拦截的违规操作\n• 告警事件：约占10%，需要人工处理的异常\n\n**处理建议：**\n• 配置合理的事件处理流程\n• 设置事件优先级和自动化响应\n• 定期分析事件趋势优化策略`,
                'assessment'
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <Activity className="w-5 h-5 text-slate-500" />
                <div className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">事件</div>
              </div>
              <div className="text-2xl font-bold text-slate-700 mb-1">
                {assessmentResult.expectedEvents}
              </div>
              <div className="text-sm text-slate-500">预计事件上报数/天</div>
            </div>
            <div 
              className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow duration-200"
              onClick={() => handleOpenDrawer(
                '业务影响等级评估',
                `**业务影响等级：${assessmentResult.impactLevel === 'high' ? '高风险' : assessmentResult.impactLevel === 'medium' ? '中风险' : '低风险'}**\n\n**评估维度：**\n• 业务流程中断风险\n• 用户工作效率影响\n• 数据安全保护效果\n• 合规要求满足程度\n\n**${assessmentResult.impactLevel === 'high' ? '高风险' : assessmentResult.impactLevel === 'medium' ? '中风险' : '低风险'}影响说明：**\n${assessmentResult.impactLevel === 'high' ? '• 可能显著影响正常业务流程\n• 需要制定详细的应急预案\n• 建议分阶段逐步实施策略\n• 加强用户培训和沟通' : assessmentResult.impactLevel === 'medium' ? '• 对部分业务流程有一定影响\n• 需要提前通知相关用户\n• 建议提供替代解决方案\n• 监控策略执行效果' : '• 对业务流程影响较小\n• 用户适应成本较低\n• 可以正常推进策略实施\n• 定期评估策略效果'}\n\n**建议措施：**\n• 制定详细的实施计划\n• 建立监控和反馈机制\n• 准备应急处理方案`,
                'assessment'
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <TrendingUp className="w-5 h-5 text-slate-500" />
                <div className={`text-xs px-2 py-1 rounded ${
                  assessmentResult.impactLevel === 'high' 
                    ? 'text-red-600 bg-red-50' 
                    : assessmentResult.impactLevel === 'medium'
                    ? 'text-amber-600 bg-amber-50'
                    : 'text-emerald-600 bg-emerald-50'
                }`}>
                  {assessmentResult.impactLevel === 'high' ? '高风险' : 
                   assessmentResult.impactLevel === 'medium' ? '中风险' : '低风险'}
                </div>
              </div>
              <div className={`text-2xl font-bold mb-1 ${
                assessmentResult.impactLevel === 'high' 
                  ? 'text-red-600' 
                  : assessmentResult.impactLevel === 'medium'
                  ? 'text-amber-600'
                  : 'text-emerald-600'
              }`}>
                {assessmentResult.impactLevel === 'high' ? '高' : 
                 assessmentResult.impactLevel === 'medium' ? '中' : '低'}
              </div>
              <div className="text-sm text-slate-500">业务影响等级</div>
            </div>
          </div>
        </div>
        
        {/* 优化建议 */}
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-blue-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-800">优化建议</h3>
          </div>
          <div className="space-y-4">
            {assessmentResult.optimizations.map((opt, index) => (
              <div key={index} className={`p-4 rounded-lg border-l-4 ${
                opt.type === 'warning' 
                  ? 'bg-amber-50 border-l-amber-400 border border-amber-200' 
                  : 'bg-blue-50 border-l-blue-400 border border-blue-200'
              }`}>
                <div className="flex items-start gap-3">
                  {opt.type === 'warning' ? (
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  ) : (
                    <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <div className={`font-medium mb-2 ${
                      opt.type === 'warning' ? 'text-amber-800' : 'text-blue-800'
                    }`}>
                      {opt.title}
                    </div>
                    <div className={`text-sm leading-relaxed ${
                      opt.type === 'warning' ? 'text-amber-700' : 'text-blue-700'
                    }`}>
                      {opt.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* 策略详情 */}
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
              <Settings className="w-4 h-4 text-slate-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-800">策略生效详情</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-sm text-slate-700">
                策略将在保存后立即生效，影响范围：{formData.targetType === 'device' ? '指定设备' : '指定员工'}
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-slate-700">
                监控的外发方式：{selectedTransferMethods.length}种
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-slate-700">
                敏感数据规则：{selectedContentRules.length}条
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
              <span className="text-sm text-slate-700">
                处置方式：{formData.action === 'allow' ? '放行监控' : '阻断拦截'}
              </span>
            </div>
          </div>
        </div>
        
        <div 
          className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow duration-200"
          onClick={() => handleOpenDrawer(
            '策略评估完成',
            `**评估状态：已完成** ✅\n\n**评估结果摘要：**\n• 影响用户数：${assessmentResult.affectedUsers}人\n• 预计事件数：${assessmentResult.expectedEvents}次/天\n• 业务影响等级：${assessmentResult.impactLevel === 'high' ? '高风险' : assessmentResult.impactLevel === 'medium' ? '中风险' : '低风险'}\n\n**下一步操作：**\n• **调整配置**：如需修改策略参数，点击"上一步"返回配置页面\n• **完成创建**：确认配置无误，点击"完成创建"正式启用策略\n• **保存草稿**：暂时保存当前配置，稍后继续编辑\n\n**重要提醒：**\n• 策略创建后将立即生效\n• 建议在业务低峰期启用新策略\n• 密切关注策略生效后的事件反馈`,
            'success'
          )}
        >
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <div>
              <h4 className="font-medium text-emerald-800 mb-1">评估完成</h4>
              <p className="text-emerald-700 text-sm">
                系统已完成策略影响评估，如需调整配置请点击"上一步"返回，确认无误可点击"完成创建"。
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* 页头区域 */}
        <div className="mb-4 bg-white rounded-lg border border-gray-200 shadow-lg">
          <div className="p-3">
            {/* 页面头部 */}
            <div className="mb-3">
              <div className="flex items-center gap-4">
                <Button
                  type="text"
                  onClick={handleBack}
                  className="text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
                  size="large"
                >
                  <ArrowLeft className="w-4 h-4" />
                  返回
                </Button>
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-1">
                    <Title className="!mb-0 font-medium text-gray-900" style={{fontSize: '18px'}}>
                      新建策略
                    </Title>
                  </div>
                  <Text className="text-gray-500 leading-relaxed" style={{fontSize: '13px'}}>配置数据防泄漏策略规则，保护企业敏感信息安全</Text>
                </div>
              </div>
            </div>
            
            {/* 步骤指示器 */}
            <div className="border-t border-gray-100 pt-3">
              <style dangerouslySetInnerHTML={{ __html: stepStyles }} />
              <div className="flex justify-center">
                <Steps current={currentStep} className="px-2">
                  <Steps.Step 
                    title="策略配置" 
                    description="配置策略基本信息和规则"
                  />
                  <Steps.Step title="信息确认" description="确认策略配置信息" />
                  <Steps.Step title="效果评估" description="智能评估策略生效效果" />
                </Steps>
              </div>
            </div>
          </div>
        </div>

        {/* 主要内容容器 */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-8 w-full">
          {currentStep === 0 && (
            <Form
              form={form}
              layout="vertical"
              initialValues={formData}
              onValuesChange={(changedValues, allValues) => {
                setFormData({ ...formData, ...changedValues })
              }}
            >
              <div className="space-y-8">
                    {/* 策略模板选择 */}
                    <div id="template-section" className="scroll-mt-6">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">1. 选择策略模板</h3>
                        <div className="h-px bg-gray-200 mb-6"></div>
                        <Form.Item
                          label="选择模板类型"
                          field="template"
                          rules={[{ required: true, message: '请选择策略模板' }]}
                        >
                          <Select
                            placeholder="请选择策略模板"
                            size="large"
                            value={formData.template}
                            onChange={(value) => {
                              const template = policyTemplates.find(t => t.value === value)
                              setFormData({ ...formData, template: value })
                              setSelectedTemplate(template || null)
                              form.setFieldValue('template', value)
                            }}
                            className="w-full"
                          >
                            {policyTemplates.map(template => (
                              <Option key={template.value} value={template.value}>
                                <Space>
                                  {template.icon}
                                  <span>{template.label}</span>
                                  <span className="text-gray-400">({template.category === 'transfer' ? '传输类' : template.category === 'communication' ? '通讯类' : template.category === 'device' ? '设备类' : template.category === 'behavior' ? '行为类' : '自定义'})</span>
                                </Space>
                              </Option>
                            ))}
                          </Select>
                        </Form.Item>
                        
                        {/* 选中的模板卡片 */}
                        {selectedTemplate && (
                          <div className="mt-6">
                            <Card 
                              className="border border-blue-200 bg-blue-50 rounded-lg shadow relative cursor-pointer hover:shadow-lg transition-shadow"
                              bodyStyle={{ padding: '20px' }}
                              onClick={() => handleOpenDrawer(
                                `策略模板：${selectedTemplate.label}`,
                                (
                                  <div className="space-y-4">
                                    <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                                      <div className="text-blue-600">{selectedTemplate.icon}</div>
                                      <div>
                                        <h4 className="font-semibold text-lg text-blue-900">{selectedTemplate.label}</h4>
                                        <p className="text-sm text-blue-700">
                                          {selectedTemplate.category === 'transfer' ? '传输类模板' : 
                                           selectedTemplate.category === 'communication' ? '通讯类模板' : 
                                           selectedTemplate.category === 'device' ? '设备类模板' : 
                                           selectedTemplate.category === 'behavior' ? '行为类模板' : '自定义模板'}
                                        </p>
                                      </div>
                                    </div>
                                    <div>
                                      <h5 className="font-medium text-gray-900 mb-2">模板描述</h5>
                                      <p className="text-gray-700 leading-relaxed">{selectedTemplate.desc}</p>
                                    </div>
                                    <div>
                                      <h5 className="font-medium text-gray-900 mb-2">当前配置</h5>
                                      <div className="space-y-2">
                                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                          <span className="text-sm text-gray-600">优先级</span>
                                          <Tag color={getPriorityColor(formData.priority)}>{getPriorityLabel(formData.priority)} ({formData.priority})</Tag>
                                        </div>
                                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                          <span className="text-sm text-gray-600">模板类型</span>
                                          <span className="text-sm font-medium">{selectedTemplate.value || '空模板'}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ),
                                'template'
                              )}
                            >
                              <Button
                                type="text"
                                size="small"
                                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                                onClick={() => {
                                  setSelectedTemplate(null)
                                  setFormData({ ...formData, template: 'empty' })
                                  form.setFieldValue('template', 'empty')
                                }}
                              >
                                ×
                              </Button>
                              <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                  <div className="text-blue-600">{selectedTemplate.icon}</div>
                                  <div className="font-semibold text-lg">{selectedTemplate.label}</div>
                                </div>
                                <div className="mb-3">
                                  <Tag color="blue" size="small">优先级：{formData.priority}</Tag>
                                </div>
                                <div className="text-gray-600 text-sm leading-relaxed">
                                  {selectedTemplate.desc}
                                </div>
                              </div>
                            </Card>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 策略通用信息 */}
                    <div id="basic-info-section" className="scroll-mt-6">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">2. 策略通用信息</h3>
                        <div className="h-px bg-gray-200 mb-6"></div>
                        <div className="space-y-6">
                          <Form.Item
                            label="策略名称"
                            field="name"
                            rules={[{ required: true, message: '请输入策略名称' }]}
                          >
                            <Input 
                              placeholder="请输入策略名称" 
                              size="large"
                              className="rounded-lg"
                            />
                          </Form.Item>
                          
                          <Form.Item
                            label={`优先级 (${formData.priority})`}
                            field="priority"
                            rules={[{ required: true, message: '请设置优先级' }]}
                          >
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <Slider
                                min={1}
                                max={100}
                                onChange={(value) => setFormData({ ...formData, priority: Array.isArray(value) ? value[0] : value })}
                                marks={{
                                  1: '低',
                                  50: '中',
                                  100: '高'
                                }}
                                style={{ marginTop: 8, marginBottom: 8 }}
                              />
                            </div>
                          </Form.Item>
                        </div>
                      </div>
                    </div>

                    {/* 外发方式配置 */}
                    <div id="transfer-methods-section" className="scroll-mt-6">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">2. 外发方式配置</h3>
                        <div className="h-px bg-gray-200 mb-6"></div>
                        <div className="space-y-6">
                          <Text className="text-gray-600 block text-base">选择需要监控的数据外发方式</Text>
                          
                          <Form.Item field="transferMethods">
                            <div className="bg-white border border-gray-200 rounded-lg p-6 w-full">
                              <div className="mb-4">
                                <h3 className="text-lg font-medium text-gray-900 mb-2">数据外发方式配置</h3>
                                <p className="text-sm text-gray-600">按类别配置数据外发管控策略</p>
                              </div>
                              
                              <Tabs
                                activeTab={activeTab}
                                onChange={setActiveTab}
                                type="card"
                                className="w-full"
                              >
                                {tabsConfig.map(tab => (
                                  <Tabs.TabPane
                                    key={tab.key}
                                    title={getTabTitle(tab)}
                                    className="pt-6"
                                  >
                                    <div className="space-y-4">
                                      {/* 终端通道配置 */}
                                      {tab.key === 'external-storage' && (
                                        <div className="space-y-4" style={{ padding: '20px' }}>
                                          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="flex-1">
                                              <div className="flex items-center gap-3 mb-2">
                                                <HardDrive className="w-5 h-5 text-gray-600" />
                                                <span className="font-medium text-gray-900">终端通道管控</span>
                                              </div>
                                              <p className="text-sm text-gray-600">{tab.description}</p>
                                            </div>
                                            <Switch
                                              checked={externalStorageEnabled}
                                              onChange={handleExternalStorageToggle}
                                              size="default"
                                            />
                                          </div>
                                          
                                          {/* 文件打印管控 - 作为终端通道的子选项 */}
                                          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="flex items-center justify-between mb-3">
                                              <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                  <FileText className="w-5 h-5 text-gray-600" />
                                                  <span className="font-medium text-gray-900">文件打印管控</span>
                                                </div>
                                                <p className="text-sm text-gray-600">敏感文件打印，或网页打印时有敏感信息，如命中敏感数据的"文件名称"或"文件内容"会进行管控</p>
                                              </div>
                                              <Switch
                                                checked={filePrintingEnabled}
                                                onChange={handleFilePrintingToggle}
                                                size="default"
                                              />
                                            </div>
                                            
                                            {filePrintingEnabled && (
                                              <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200">
                                                <div className="mb-2">
                                                  <span className="text-sm font-medium text-gray-900">支持的操作系统：</span>
                                                </div>
                                                <Checkbox.Group
                                                  value={selectedSystems}
                                                  onChange={handleSystemsChange}
                                                  className="flex gap-6"
                                                >
                                                  <Checkbox value="windows">
                                                    <span className="text-sm">Windows 系统</span>
                                                  </Checkbox>
                                                  <Checkbox value="mac">
                                                    <span className="text-sm">macOS 系统</span>
                                                  </Checkbox>
                                                </Checkbox.Group>
                                              </div>
                                            )}
                                          </div>
                                          
                                          {/* 桌面应用管控 - 作为终端通道的子选项 */}
                                          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="flex items-center justify-between mb-3">
                                              <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                  <HardDrive className="w-5 h-5 text-gray-600" />
                                                  <span className="font-medium text-gray-900">桌面应用管控</span>
                                                </div>
                                                <p className="text-sm text-gray-600">监控桌面应用的文件外发行为，包括聊天软件、网盘、云笔记等应用</p>
                                              </div>
                                              <Switch
                                                checked={desktopAppsEnabled}
                                                onChange={handleDesktopAppsToggle}
                                                size="default"
                                              />
                                            </div>
                                            
                                            {desktopAppsEnabled && (
                                              <>
                                                <DesktopAppsTransfer />
                                              </>
                                            )}
                                          </div>
                                        </div>
                                      )}
                                      

                                      

                      
                      {/* Web网站配置 */}
                      {tab.key === 'web-sites' && (
                        <div className="space-y-4" style={{ padding: '20px' }}>
                          {/* Web网站开关 */}
                          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <Wifi className="w-5 h-5 text-gray-600" />
                                <span className="font-medium text-gray-900">Web网站管控</span>
                              </div>
                              <p className="text-sm text-gray-600">{tab.description}</p>
                            </div>
                            <Switch
                              checked={webSitesEnabled}
                              onChange={handleWebSitesToggle}
                              size="default"
                            />
                          </div>
                          
                          {webSitesEnabled && (
                            <>
                              {/* 管控模式选择 */}
                              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                                <div className="mb-3">
                                  <div className="flex items-center gap-3 mb-2">
                                    <Wifi className="w-5 h-5 text-gray-600" />
                                    <span className="font-medium text-gray-900">Web网站管控模式</span>
                                  </div>
                                  <p className="text-sm text-gray-600">选择对Web网站的管控方式</p>
                                </div>
                            
                            <Radio.Group
                              value={webControlMode}
                              onChange={setWebControlMode}
                              className="flex gap-6"
                            >
                              <Radio value="all">
                                <span className="text-sm font-medium">管控全部网站</span>
                              </Radio>
                              <Radio value="specific">
                                <span className="text-sm font-medium">管控指定网站</span>
                              </Radio>
                            </Radio.Group>


                          </div>



                          {/* 管控指定网站的穿梭框 */}
                          {webControlMode === 'specific' && (
                            <div className="bg-white border border-gray-200 rounded-lg p-4 w-full">
                              <div className="mb-3">
                                <h4 className="text-sm font-medium text-gray-900">选择管控网站</h4>
                              </div>
                              <WebSitesTransfer
                                mode="specific"
                                selectedWebsites={selectedWebsites}
                                excludedWebsites={excludedWebsites}
                                onSelectedChange={setSelectedWebsites}
                                onExcludedChange={setExcludedWebsites}
                              />
                            </div>
                          )}

                              {/* 排除网站列表 */}
                              {webControlMode === 'all' && (
                                <div className="bg-white border border-gray-200 rounded-lg p-4">
                                  <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                      <Globe className="w-4 h-4 text-blue-500" />
                                      <h4 className="text-sm font-medium text-gray-900">需要排除的网站</h4>
                                    </div>
                                    <Button
                                      onClick={() => setShowExcludeWebsiteModal(true)}
                                      className="flex items-center gap-2"
                                      size="small"
                                    >
                                      <Plus className="w-4 h-4" />
                                      添加排除网站
                                    </Button>
                                  </div>
                                  
                                  {/* 搜索框 */}
                                  <div className="mb-4">
                                    <Input
                                      placeholder="搜索网站名称"
                                      prefix={<Search className="w-4 h-4 text-gray-400" />}
                                      value={excludeWebsiteSearchTerm}
                                      onChange={setExcludeWebsiteSearchTerm}
                                      className="w-full"
                                    />
                                  </div>
                                  
                                  {/* 排除网站列表 */}
                                  <div className="bg-white border border-gray-200 rounded-lg">
                                    <div className="grid grid-cols-2 gap-4 p-3 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-700">
                                      <div>网站名称</div>
                                      <div>修改时间</div>
                                    </div>
                                    
                                    {filteredExcludedWebsites.length === 0 ? (
                                      <div className="text-center py-8 text-gray-500">
                                        <Globe className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                                        <p className="text-sm">暂无排除网站</p>
                                      </div>
                                    ) : (
                                      <div className="divide-y divide-gray-200">
                                        {filteredExcludedWebsites.map((item, index) => (
                                          <div key={index} className="grid grid-cols-2 gap-4 p-3 hover:bg-gray-50 group">
                                            <div className="flex items-center gap-2">
                                              <Globe className="w-4 h-4 text-gray-400" />
                                              <span className="text-sm">{item.name}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                              <span className="text-sm text-gray-500">{item.modifiedTime}</span>
                                              <button
                                                onClick={() => handleRemoveExcludedWebsite(item.id)}
                                                className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
                                              >
                                                <X className="w-4 h-4" />
                                              </button>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}



                            </>
                          )}
                        </div>
                      )}
                      

                      
                      {/* 邮件配置 */}
                      {tab.key === 'email' && (
                        <div className="space-y-4" style={{ padding: '20px' }}>
                          {/* 邮件开关 */}
                          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <Mail className="w-5 h-5 text-gray-600" />
                                <span className="font-medium text-gray-900">邮件管控</span>
                              </div>
                              <p className="text-sm text-gray-600">{tab.description}</p>
                            </div>
                            <Switch
                              checked={emailEnabled}
                              onChange={handleEmailToggle}
                              size="default"
                            />
                          </div>
                          
                          {emailEnabled && (
                            <>




                              {/* 邮件管控模式选择 */}
                              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                                <div className="mb-3">
                                  <div className="flex items-center gap-3 mb-2">
                                    <Send className="w-5 h-5 text-gray-600" />
                                    <span className="font-medium text-gray-900">邮件管控模式</span>
                                  </div>
                                  <p className="text-sm text-gray-600">选择对邮件服务商的管控方式</p>
                                </div>
                                
                                <Radio.Group
                                  value={emailControlMode}
                                  onChange={setEmailControlMode}
                                  className="flex gap-6"
                                >
                                  <Radio value="all">
                                    <span className="text-sm font-medium">管控全部邮件服务商</span>
                                  </Radio>
                                  <Radio value="specific">
                                    <span className="text-sm font-medium">管控指定邮件服务商</span>
                                  </Radio>
                                </Radio.Group>


                              </div>

                              {/* 管控指定邮件服务商的穿梭框 */}
                              {emailControlMode === 'specific' && (
                                <div className="bg-white border border-gray-200 rounded-lg p-4">
                                  <div className="mb-3">
                                    <h4 className="text-sm font-medium text-gray-900">选择管控邮件服务商</h4>
                                  </div>
                                  <EmailProvidersTransfer
                                    mode="specific"
                                    selectedProviders={selectedEmailProviders}
                                    excludedProviders={excludedEmailProviders}
                                    onSelectedChange={setSelectedEmailProviders}
                                    onExcludedChange={setExcludedEmailProviders}
                                    emailProvidersData={emailProvidersData}
                                  />
                                </div>
                              )}



                              {/* 邮箱地址白名单配置 */}
                              <div className="bg-white border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-4">
                                  <div className="flex items-center gap-2">
                                    <Shield className="w-4 h-4 text-green-500" />
                                    <h4 className="text-sm font-medium text-gray-900">邮箱地址白名单</h4>
                                  </div>
                                  <Button
                                    onClick={() => setShowEmailWhitelistModal(true)}
                                    className="flex items-center gap-2"
                                    size="small"
                                  >
                                    <Plus className="w-4 h-4" />
                                    添加豁免邮箱
                                  </Button>
                                </div>
                                
                                {/* 白名单列表 */}
                                <div className="bg-white border border-gray-200 rounded-lg">
                                  <div className="grid grid-cols-2 gap-4 p-3 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-700">
                                    <div>邮箱地址</div>
                                    <div>修改时间</div>
                                  </div>
                                  
                                  {emailWhitelist.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500">
                                      <Mail className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                                      <p className="text-sm">暂无豁免邮箱地址</p>
                                    </div>
                                  ) : (
                                    <div className="divide-y divide-gray-200">
                                      {emailWhitelist.map((item, index) => (
                                        <div key={index} className="grid grid-cols-2 gap-4 p-3 hover:bg-gray-50 group">
                                          <div className="flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-gray-400" />
                                            <span className="text-sm">{item.email}</span>
                                          </div>
                                          <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-500">{item.modifiedTime}</span>
                                            <button
                                              onClick={() => handleRemoveEmailFromWhitelist(item.id)}
                                              className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
                                            >
                                              <X className="w-4 h-4" />
                                            </button>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                      
                      {/* 其他tab的占位内容 */}
                      {!['external-storage', 'desktop-apps', 'web-sites', 'email'].includes(tab.key) && (
                        <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200" style={{ margin: '20px' }}>
                          <div className="flex flex-col items-center gap-3">
                            {tab.icon}
                            <span className="text-lg font-medium text-gray-900">{tab.title}</span>
                            <p className="text-sm text-gray-600">此类别的配置功能正在开发中</p>
                          </div>
                        </div>
                      )}
                                    </div>
                                  </Tabs.TabPane>
                                ))}
                              </Tabs>
                            </div>
                          </Form.Item>
                        </div>
                      </div>
                    </div>

                    {/* 管控动作配置 */}
                    <div id="control-actions-section" className="scroll-mt-6">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">3. 管控动作配置</h3>
                        <div className="h-px bg-gray-200 mb-6"></div>
                        <Text className="text-gray-600 mb-4 block">配置数据外发的具体管控行为</Text>
                        
                        <Form.Item field="controlActions">
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">

                            
                            <div className="space-y-3">
                              {/* 文件外发 */}
                              <div className="flex items-center justify-between p-3 bg-white rounded border border-gray-100">
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-blue-500" />
                                  <span className="text-sm font-medium text-gray-900">文件外发</span>
                                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">默认开启</span>
                                </div>
                                <Switch
                                  checked={controlActionsEnabled['web-sites'].fileTransfer}
                                  disabled={true}
                                  size="default"
                                />
                              </div>
                              
                              {/* 剪贴板复制 */}
                              <div className="flex items-center justify-between p-3 bg-white rounded border border-gray-100">
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-green-500" />
                                  <span className="text-sm font-medium text-gray-900">剪贴板复制</span>
                                </div>
                                <Switch
                                  checked={controlActionsEnabled['web-sites'].clipboardCopy}
                                  onChange={(checked) => handleControlActionToggle('web-sites', 'clipboardCopy', checked)}
                                  size="default"
                                />
                              </div>
                              
                              {/* 剪贴板粘贴 */}
                              <div className="flex items-center justify-between p-3 bg-white rounded border border-gray-100">
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-purple-500" />
                                  <span className="text-sm font-medium text-gray-900">剪贴板粘贴</span>
                                </div>
                                <Switch
                                  checked={controlActionsEnabled['web-sites'].clipboardPaste}
                                  onChange={(checked) => handleControlActionToggle('web-sites', 'clipboardPaste', checked)}
                                  size="default"
                                />
                              </div>
                              
                              {/* 文件上传 */}
                              <div className="flex items-center justify-between p-3 bg-white rounded border border-gray-100">
                                <div className="flex items-center gap-2">
                                  <Upload className="w-4 h-4 text-orange-500" />
                                  <span className="text-sm font-medium text-gray-900">文件上传</span>
                                </div>
                                <Switch
                                  checked={controlActionsEnabled['web-sites'].fileUpload || false}
                                  onChange={(checked) => handleControlActionToggle('web-sites', 'fileUpload', checked)}
                                  size="default"
                                />
                              </div>
                              
                              {/* 文件下载 */}
                              <div className="flex items-center justify-between p-3 bg-white rounded border border-gray-100">
                                <div className="flex items-center gap-2">
                                  <Download className="w-4 h-4 text-teal-500" />
                                  <span className="text-sm font-medium text-gray-900">文件下载</span>
                                </div>
                                <Switch
                                  checked={controlActionsEnabled['web-sites'].fileDownload || false}
                                  onChange={(checked) => handleControlActionToggle('web-sites', 'fileDownload', checked)}
                                  size="default"
                                />
                              </div>
                            </div>
                          </div>
                        </Form.Item>
                      </div>
                    </div>

                    {/* 外发内容配置 */}
                    <div id="content-config-section" className="scroll-mt-6">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">4. 外发内容配置</h3>
                        <div className="h-px bg-gray-200 mb-6"></div>
                        <Text className="text-gray-600 mb-4 block">选择需要监控的敏感数据规则</Text>
                        
                        {/* 筛选和添加按钮 */}
                        <div className="mb-4 flex justify-between items-center">
                          <Input
                            placeholder="搜索规则名称"
                            value={ruleNameFilter}
                            onChange={(value) => setRuleNameFilter(value)}
                            className="w-64"
                            prefix={<Search className="w-4 h-4 text-gray-400" />}
                          />

                        </div>
                        
                        <Form.Item field="contentRules">
                          <Table
                            className="border border-gray-200 rounded"
                            data={filteredSensitiveDataRules}
                            pagination={false}
                            columns={[
                              {
                                title: '规则名称',
                                dataIndex: 'name',
                                key: 'name',
                                width: 200,
                                render: (name) => (
                                  <span className="font-medium">{name}</span>
                                )
                              },
                              {
                                title: '规则类型',
                                dataIndex: 'ruleType',
                                key: 'ruleType',
                                width: 120,
                                render: (ruleType) => (
                                  <Tag color={ruleType === '内置' ? 'blue' : 'green'}>
                                    {ruleType}
                                  </Tag>
                                )
                              },
                              {
                                title: '最后修改时间',
                                dataIndex: 'lastModified',
                                key: 'lastModified',
                                width: 150,
                                render: (date) => (
                                  <span className="text-gray-600">{date}</span>
                                )
                              },
                              {
                                title: '分类分级',
                                dataIndex: 'classification',
                                key: 'classification',
                                width: 180,
                                render: (classification) => (
                                  <Tag color={
                                    classification === '公开' ? 'green' :
                                    classification === '内部' ? 'blue' :
                                    classification === '机密' ? 'orange' :
                                    classification === '绝密' ? 'red' : 'gray'
                                  }>
                                    {classification}
                                  </Tag>
                                )
                              },
                              {
                                title: '操作',
                                key: 'action',
                                width: 100,
                                render: (_, record) => (
                                  <Button
                                    type="text"
                                    size="small"
                                    status="danger"
                                    onClick={() => {
                                      const newContentRules = formData.contentRules.filter(id => id !== record.id)
                                      setFormData({ ...formData, contentRules: newContentRules })
                                    }}
                                  >
                                    移除
                                  </Button>
                                )
                              }
                            ]}
                            rowKey="id"
                          />
                        </Form.Item>
                      </div>
                    </div>

                    {/* 处置方式 */}
                    <div id="action-section" className="scroll-mt-6">
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">5. 处置方式</h3>
                        <div className="h-px bg-gray-200 mb-6"></div>
                        <Text className="text-gray-600 mb-6 block text-base">选择检测到敏感数据时的处理方式</Text>
                        <Form.Item
                          field="action"
                          rules={[{ required: true, message: '请选择处置方式' }]}
                        >
                          <Radio.Group
                            onChange={(value) => {
                              setFormData({ ...formData, action: value })
                            }}
                          >
                            <div className="flex flex-col md:flex-row gap-3 max-w-7xl">
                              <div className={`flex-1 border rounded-lg p-3 transition-all cursor-pointer min-h-[60px] ${
                                formData.action === 'allow' 
                                  ? 'border-blue-500 bg-blue-50 shadow-md' 
                                  : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                              }`}>
                                <div className="flex items-center gap-3 mb-1">
                                  <Radio value="allow" />
                                  <div className="font-semibold text-gray-900 text-base">放行</div>
                                </div>
                                <div className="text-gray-600 text-sm leading-relaxed ml-8">允许操作，不进行任何限制</div>
                              </div>

                              <div className={`flex-1 border rounded-lg p-3 transition-all cursor-pointer min-h-[60px] ${
                                formData.action === 'block' 
                                  ? 'border-blue-500 bg-blue-50 shadow-md' 
                                  : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                              }`}>
                                <div className="flex items-center gap-3 mb-1">
                                  <Radio value="block" />
                                  <div className="font-semibold text-gray-900 text-base">阻断</div>
                                </div>
                                <div className="text-gray-600 text-sm leading-relaxed ml-8">阻止操作并记录日志</div>
                              </div>
                            </div>
                          </Radio.Group>
                        </Form.Item>
                        
                        {/* 选中选项的详细描述 */}
                        {formData.action && (
                          <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-200 max-w-6xl">
            <h4 className="text-base font-semibold text-gray-900 mb-4">详细说明</h4>
            <div className="text-sm text-gray-700 space-y-4">
              {formData.action === 'allow' && (
                <div>
                  <p className="mb-2"><strong>放行策略：</strong>当检测到敏感数据时，系统将允许用户继续执行操作。</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    <li>不会阻止任何操作</li>
                    <li>建议仅在确认安全的情况下使用</li>
                  </ul>
                </div>
              )}

              {formData.action === 'block' && (
                <div>
                  <p className="mb-2"><strong>阻断策略：</strong>当检测到敏感数据时，系统将立即阻止操作并记录详细日志。</p>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    <li>立即阻止包含敏感数据的操作</li>
                    <li>记录完整的操作日志和阻断原因</li>
                    <li>向用户显示阻断提示信息</li>
                    <li>适用于高风险场景，确保数据安全</li>
                  </ul>
                </div>
              )}
              
              
              {/* 管控动作 */}
              <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-900">管控动作</span>
                </div>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                      <span>审计上报：记录并上报所有敏感操作行为</span>
                    </div>
                    <Switch
                      checked={true}
                      disabled={true}
                      size="small"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                      <span>截图取证：自动截取敏感操作画面</span>
                    </div>
                    <Switch
                      checked={true}
                      size="small"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                      <span>文件留存：保存传输的敏感文件副本</span>
                    </div>
                    <Switch
                      checked={true}
                      size="small"
                    />
                  </div>
                </div>
              </div>
              
              {/* 桌面应用阻断限制警告 */}
              {formData.action === 'block' && (
                <div 
                  className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-xl shadow-sm cursor-pointer hover:shadow-md transition-shadow duration-200"
                  onClick={() => handleOpenDrawer(
                    '桌面应用阻断限制提醒',
                    `以下桌面应用由于技术架构限制，不支持阻断功能，仅支持审计监控：\n\n**Windows 系统：**\n• Notion - 云笔记软件 • 仅支持审计\n• Obsidian - 知识管理软件 • 仅支持审计\n• Evernote - 云笔记软件 • 仅支持审计\n\n**macOS 系统：**\n• OneNote - 云文档软件 • 仅支持审计\n• Notion - 云笔记软件 • 仅支持审计\n\n**解决方案建议：**\n• 审计模式：对这些软件使用审计策略，记录操作日志但不阻断\n• 替代方案：选择支持阻断功能的同类软件\n• 策略调整：如需完全阻断，请调整应用选择或使用放行策略`,
                    'warning'
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <h5 className="text-lg font-bold text-orange-900">桌面应用阻断限制提醒</h5>
                        <div className="px-2 py-1 bg-orange-200 text-orange-800 text-xs font-medium rounded-full">
                          重要
                        </div>
                      </div>
                      <p className="text-sm text-orange-800 mb-4 leading-relaxed font-medium">
                        以下桌面应用由于技术架构限制，不支持阻断功能，仅支持审计监控：
                      </p>
                      
                      {/* Windows系统软件 */}
                      <div className="mb-5">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                            <Monitor className="w-4 h-4 text-blue-600" />
                          </div>
                          <h6 className="text-base font-semibold text-orange-900">Windows 系统</h6>
                          <div className="h-px bg-orange-200 flex-1 ml-2"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-8">
                          <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg border border-orange-100">
                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                              <FileText className="w-4 h-4 text-purple-600" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 text-sm">Notion</div>
                              <div className="text-xs text-gray-600">云笔记软件 • 仅支持审计</div>
                            </div>
                            <div className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                              不支持阻断
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg border border-orange-100">
                            <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                              <FileText className="w-4 h-4 text-indigo-600" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 text-sm">Obsidian</div>
                              <div className="text-xs text-gray-600">知识管理软件 • 仅支持审计</div>
                            </div>
                            <div className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                              不支持阻断
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg border border-orange-100">
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                              <FileText className="w-4 h-4 text-green-600" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 text-sm">Evernote</div>
                              <div className="text-xs text-gray-600">云笔记软件 • 仅支持审计</div>
                            </div>
                            <div className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                              不支持阻断
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Mac系统软件 */}
                      <div className="mb-5">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                            <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09z"/>
                              <path d="M15.53 3.83c.893-1.09 1.477-2.602 1.315-4.11-1.297.078-2.897.871-3.777 1.947-.806.942-1.567 2.514-1.405 3.96 1.506.117 3.022-.78 3.867-1.797z"/>
                            </svg>
                          </div>
                          <h6 className="text-base font-semibold text-orange-900">macOS 系统</h6>
                          <div className="h-px bg-orange-200 flex-1 ml-2"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-8">
                          <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg border border-orange-100">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <FileSpreadsheet className="w-4 h-4 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 text-sm">OneNote</div>
                              <div className="text-xs text-gray-600">云文档软件 • 仅支持审计</div>
                            </div>
                            <div className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                              不支持阻断
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg border border-orange-100">
                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                              <FileText className="w-4 h-4 text-purple-600" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 text-sm">Notion</div>
                              <div className="text-xs text-gray-600">云笔记软件 • 仅支持审计</div>
                            </div>
                            <div className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                              不支持阻断
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* 建议和说明 */}
                      <div className="bg-white/80 rounded-lg p-4 border border-orange-100">
                        <div className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <h6 className="font-semibold text-gray-900 text-sm mb-2">解决方案建议</h6>
                            <ul className="text-sm text-gray-700 space-y-1">
                              <li className="flex items-start gap-2">
                                <span className="w-1 h-1 bg-gray-400 rounded-full flex-shrink-0 mt-2"></span>
                                <span><strong>审计模式：</strong>对这些软件使用审计策略，记录操作日志但不阻断</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="w-1 h-1 bg-gray-400 rounded-full flex-shrink-0 mt-2"></span>
                                <span><strong>替代方案：</strong>选择支持阻断功能的同类软件</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <span className="w-1 h-1 bg-gray-400 rounded-full flex-shrink-0 mt-2"></span>
                                <span><strong>策略调整：</strong>如需完全阻断，请调整应用选择或使用放行策略</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
                      </div>
                    </div>

                    {/* 生效对象 */}
                    <div id="target-section" className="scroll-mt-6 mt-12">
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">6. 生效对象</h3>
                        <div className="h-px bg-gray-200 mb-6"></div>
                        <Form.Item label="对象类型" field="targetType">
                          <Radio.Group>
                            <Radio value="device">设备</Radio>
                            <Radio value="employee">员工</Radio>
                          </Radio.Group>
                        </Form.Item>

                        <Divider />

                        <Grid.Row gutter={[16, 24]}>
                          <Grid.Col xs={24} sm={24} md={12} lg={12} xl={12}>
                            <Form.Item label="选择目标">
                              <Select
                                mode="multiple"
                                placeholder={`请选择${formData.targetType === 'device' ? '设备' : '员工'}`}
                                value={formData.targets}
                                onChange={(value) => setFormData({ ...formData, targets: value })}
                              >
                                {(formData.targetType === 'device' ? deviceList : employeeList).map(item => (
                                  <Option key={item.id} value={item.id}>
                                    {item.name} {formData.targetType === 'device' ? `(${item.type})` : `(${item.department})`}
                                  </Option>
                                ))}
                              </Select>
                            </Form.Item>
                          </Grid.Col>
                          <Grid.Col xs={24} sm={24} md={12} lg={12} xl={12}>
                            <Form.Item label="排除目标">
                              <Select
                                mode="multiple"
                                placeholder={`请选择要排除的${formData.targetType === 'device' ? '设备' : '员工'}`}
                                value={formData.excludeTargets}
                                onChange={(value) => setFormData({ ...formData, excludeTargets: value })}
                              >
                                {(formData.targetType === 'device' ? deviceList : employeeList).map(item => (
                                  <Option key={item.id} value={item.id}>
                                    {item.name} {formData.targetType === 'device' ? `(${item.type})` : `(${item.department})`}
                                  </Option>
                                ))}
                              </Select>
                            </Form.Item>
                          </Grid.Col>
                        </Grid.Row>
                      </div>
                    </div>

                    {/* 操作按钮 */}
                    <div id="actions-section" className="scroll-mt-6">
                      <div className="pt-8 border-t border-gray-200">
                        <div className="flex justify-end items-center gap-4">
                          <Space size="large" className="flex flex-col sm:flex-row">
                            <Button 
                              size="large"
                              className="px-8 py-2 border-blue-300 text-blue-600 hover:border-blue-400 hover:bg-blue-50"
                            >
                              保存草稿
                            </Button>
                            <Button 
                              type="primary" 
                              onClick={handleNext}
                              size="large"
                              className="px-12 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 shadow-lg"
                            >
                              下一步
                            </Button>
                          </Space>
                        </div>
                      </div>
                    </div>
              </div>
            </Form>
          )}
          
          {/* 配置汇总页面 */}
          {currentStep === 1 && renderConfigSummary()}
          
          {/* 智能评估页面 */}
          {currentStep === 2 && renderSmartAssessment()}
          
          {/* 操作按钮 - 所有步骤共用 */}
          {currentStep > 0 && (
            <div className="pt-8 border-t border-gray-200 mt-8">
              <div className="flex justify-between items-center">
                {/* 左侧返回按钮 */}
                <div>
                  {currentStep === 1 && (
                    <Button 
                      onClick={handlePrev}
                      size="large"
                      className="px-8 py-2 border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50 flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      返回修改
                    </Button>
                  )}
                  {currentStep === 2 && (
                    <Button 
                      onClick={handlePrev}
                      size="large"
                      className="px-8 py-2 border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50 flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      返回确认
                    </Button>
                  )}
                </div>
                
                {/* 右侧操作按钮 */}
                <div>
                  <Space size="large" className="flex flex-col sm:flex-row">
                    {currentStep < 2 && (
                      <Button 
                        size="large"
                        className="px-8 py-2 border-blue-300 text-blue-600 hover:border-blue-400 hover:bg-blue-50"
                      >
                        保存草稿
                      </Button>
                    )}
                    <Button 
                      type="primary" 
                      onClick={handleNext}
                      size="large"
                      className="px-12 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 shadow-lg"
                    >
                      {currentStep === 2 ? '完成创建' : '下一步'}
                    </Button>
                  </Space>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 悬浮导航组件 */}
        <div className="fixed top-1/2 right-6 transform -translate-y-1/2 z-50 hidden">
          <div className="bg-white rounded-lg border border-gray-200 shadow-xl p-3 w-48">
            <h4 className="text-xs font-medium text-gray-600 mb-2 text-center">页面导航</h4>
            <div className="space-y-0.5">
              <button onClick={() => scrollToSection('template-section')} className="block w-full text-left px-2 py-1 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                1. 选择策略模板
              </button>
              <button onClick={() => scrollToSection('basic-info-section')} className="block w-full text-left px-2 py-1 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                2. 策略通用信息
              </button>
              <button onClick={() => scrollToSection('transfer-methods-section')} className="block w-full text-left px-2 py-1 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                2. 外发方式配置
              </button>
              <button onClick={() => scrollToSection('control-actions-section')} className="block w-full text-left px-2 py-1 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                3. 管控动作配置
              </button>
              <button onClick={() => scrollToSection('content-config-section')} className="block w-full text-left px-2 py-1 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                4. 外发内容配置
              </button>
              <button onClick={() => scrollToSection('action-section')} className="block w-full text-left px-2 py-1 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                5. 处置方式
              </button>
              <button onClick={() => scrollToSection('target-section')} className="block w-full text-left px-2 py-1 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                6. 生效对象
              </button>
              <button onClick={() => scrollToSection('actions-section')} className="block w-full text-left px-2 py-1 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                操作按钮
              </button>
            </div>
          </div>
        </div>
        
        {/* 规则抽屉 */}
        <RuleDrawer
          visible={ruleDrawerVisible}
          onClose={handleRuleDrawerClose}
          onSave={handleRuleSave}
          editingRule={editingRule}
          classifications={classifications}
        />
        
        {/* 邮箱白名单弹窗 */}
        <Modal
          title={
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-500" />
              <span>添加豁免邮箱地址</span>
            </div>
          }
          visible={showEmailWhitelistModal}
          onOk={handleAddEmailToWhitelist}
          onCancel={() => {
            setShowEmailWhitelistModal(false)
            setNewWhitelistEmail('')
          }}
          okText="添加"
          cancelText="取消"
          okButtonProps={{
            disabled: !newWhitelistEmail.trim()
          }}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                邮箱地址
              </label>
              <Input
                placeholder="请输入邮箱地址，如：user@example.com"
                value={newWhitelistEmail}
                onChange={setNewWhitelistEmail}
                onPressEnter={handleAddEmailToWhitelist}
              />
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-500 mt-0.5" />
                <div className="text-sm text-blue-700">
                  <p className="font-medium mb-1">白名单说明：</p>
                  <ul className="space-y-1 text-xs">
                    <li>• 添加到白名单的邮箱地址将不受邮件管控策略限制</li>
                    <li>• 支持完整邮箱地址格式，如：user@example.com</li>
                    <li>• 白名单邮箱可以正常发送和接收邮件</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Modal>
        
        {/* 排除网站弹窗 */}
        <Modal
          title={
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-orange-500" />
              <span>添加排除网站</span>
            </div>
          }
          visible={showExcludeWebsiteModal}
          onOk={handleAddExcludeWebsite}
          onCancel={() => {
            setShowExcludeWebsiteModal(false)
            setNewExcludeWebsite('')
          }}
          okText="添加"
          cancelText="取消"
          okButtonProps={{
            disabled: !newExcludeWebsite.trim()
          }}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                网站地址
              </label>
              <Input
                placeholder="请输入网站地址，如：www.example.com"
                value={newExcludeWebsite}
                onChange={setNewExcludeWebsite}
                onPressEnter={handleAddExcludeWebsite}
              />
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-orange-500 mt-0.5" />
                <div className="text-sm text-orange-700">
                  <p className="font-medium mb-1">排除网站说明：</p>
                  <ul className="space-y-1 text-xs">
                    <li>• 添加到排除列表的网站将不受网站管控策略限制</li>
                    <li>• 支持域名格式，如：www.example.com 或 example.com</li>
                    <li>• 排除网站可以正常访问和使用</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Modal>

        {/* 内容展示抽屉 */}
        <Drawer
          width={600}
          title={
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Info className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-lg font-semibold text-gray-900">
                {drawerContent?.title || '详细信息'}
              </span>
            </div>
          }
          visible={drawerVisible}
          onOk={handleCloseDrawer}
          onCancel={handleCloseDrawer}
          footer={
            <div className="flex justify-end">
              <Button onClick={handleCloseDrawer} type="primary">
                关闭
              </Button>
            </div>
          }
        >
          <div className="space-y-4">
            {drawerContent?.content}
          </div>
        </Drawer>
      </div>
    </div>
  )
}

export default PolicyCreatePage