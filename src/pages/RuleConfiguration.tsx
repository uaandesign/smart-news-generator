import React, { useState } from 'react';
import { 
  Shield, 
  FileText, 
  Search, 
  Plus, 
  Edit, 
  Edit2,
  Trash2, 
  Settings, 
  Filter, 
  Download, 
  Upload, 
  Eye, 
  Play, 
  Pause, 
  MoreHorizontal,
  AlertTriangle,
  CheckCircle,
  Clock,
  Tag,
  Folder,
  FolderOpen,
  Database,
  Hash,
  Target,
  Layers,
  BookOpen,
  TreePine,
  ChevronDown,
  ChevronRight,
  TestTube,
  Code,
  X,
  Monitor,
  Globe,
  MessageSquare,
  FileSpreadsheet,
  Terminal,
  Wifi,
  Bot,
  Archive,
  Image,
  User,
  CreditCard,
  Building,
  HardDrive
} from 'lucide-react';

const RuleConfiguration: React.FC = () => {
  const [activeTab, setActiveTab] = useState('rules');
  const [activeKeywordTab, setActiveKeywordTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRules, setSelectedRules] = useState<string[]>([]);
  
  // 规则组相关状态
  const [selectedRuleGroup, setSelectedRuleGroup] = useState('all');
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['personal', 'financial']);
  const [showAddGroupModal, setShowAddGroupModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState<string | null>(null);
  
  // 通道配置相关状态
  const [appSearchTerm, setAppSearchTerm] = useState('');
  const [selectedAppCategory, setSelectedAppCategory] = useState('all');
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [activeChannelTab, setActiveChannelTab] = useState('outbound'); // 通道配置子tab
  const [selectedOutboundCategory, setSelectedOutboundCategory] = useState('聊天软件'); // 外发通道选中的分类
  
  // 内网地址相关状态
  const [selectedIntranetCategory, setSelectedIntranetCategory] = useState('intranet-address'); // 内网地址分类
  const [domainSearchTerm, setDomainSearchTerm] = useState(''); // 域名搜索
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]); // 选中的域名
  
  // 文件类型配置相关状态
  const [selectedFileTypeCategory, setSelectedFileTypeCategory] = useState('all'); // 选中的文件类型分类
  const [selectedFileFormat, setSelectedFileFormat] = useState(''); // 选中的文件格式
  const [fileExtensionSearchTerm, setFileExtensionSearchTerm] = useState(''); // 文件后缀搜索
  
  // 分页相关状态
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  
  // 网站配置相关状态
  const [websiteSearchTerm, setWebsiteSearchTerm] = useState('');
  const [selectedWebsiteCategory, setSelectedWebsiteCategory] = useState('all');

  // 模拟数据
  const ruleCategories = [
    { id: 'all', name: '全部规则', count: 156 },
    { id: 'personal', name: '个人信息', count: 45 },
    { id: 'financial', name: '金融信息', count: 32 },
    { id: 'business', name: '商业机密', count: 28 },
    { id: 'technical', name: '技术资料', count: 25 },
    { id: 'internal', name: '内部信息', count: 26 }
  ];

  // 规则组数据结构
  const ruleGroups = [
    {
      id: 'all',
      name: '全部规则',
      icon: <Database size={16} />,
      count: 162,
      children: [],
      type: 'builtin'
    },
    {
      id: 'personal',
      name: '个人信息识别',
      icon: <Shield size={16} />,
      count: 45,
      type: 'builtin',
      children: [
        { id: 'personal-id', name: '身份证件', count: 15, type: 'builtin' },
        { id: 'personal-contact', name: '联系方式', count: 18, type: 'builtin' },
        { id: 'personal-biometric', name: '生物特征', count: 12, type: 'builtin' }
      ]
    },
    {
      id: 'financial',
      name: '金融信息',
      icon: <Target size={16} />,
      count: 32,
      type: 'builtin',
      children: [
        { id: 'financial-card', name: '银行卡号', count: 12, type: 'builtin' },
        { id: 'financial-account', name: '账户信息', count: 10, type: 'builtin' },
        { id: 'financial-payment', name: '支付信息', count: 10, type: 'builtin' }
      ]
    },
    {
      id: 'business',
      name: '商业机密',
      icon: <Folder size={16} />,
      count: 28,
      type: 'builtin',
      children: [
        { id: 'business-contract', name: '合同文件', count: 8, type: 'builtin' },
        { id: 'business-strategy', name: '战略规划', count: 12, type: 'builtin' },
        { id: 'business-finance', name: '财务报表', count: 8, type: 'builtin' }
      ]
    },
    {
      id: 'technical',
      name: '技术资料',
      icon: <Code size={16} />,
      count: 25,
      type: 'builtin',
      children: [
        { id: 'technical-code', name: '源代码', count: 10, type: 'builtin' },
        { id: 'technical-api', name: 'API密钥', count: 8, type: 'builtin' },
        { id: 'technical-config', name: '配置文件', count: 7, type: 'builtin' }
      ]
    },
    {
      id: 'internal',
      name: '内部信息',
      icon: <BookOpen size={16} />,
      count: 26,
      type: 'builtin',
      children: [
        { id: 'internal-hr', name: '人事信息', count: 12, type: 'builtin' },
        { id: 'internal-admin', name: '行政文件', count: 8, type: 'builtin' },
        { id: 'internal-meeting', name: '会议记录', count: 6, type: 'builtin' }
      ]
    },
    {
      id: 'custom',
      name: '自定义规则组',
      icon: <Settings size={16} />,
      count: 6,
      type: 'custom',
      children: [
        { id: 'custom-project', name: '项目相关', count: 3, type: 'custom' },
        { id: 'custom-department', name: '部门专用', count: 3, type: 'custom' }
      ]
    }
  ];

  const sensitiveRules = [
    {
      id: '1',
      name: '身份证号检测',
      groupId: 'personal-id',
      category: 'personal',
      classification: '机密',
      classificationLevel: 2,
      type: '正则表达式',
      ruleType: 'builtin',
      status: 'active',
      priority: 'high',
      matchCount: 1245,
      accuracy: 98.5,
      lastUpdated: '2024-01-15',
      relatedPolicies: 8,
      relatedEvents: 156,
      description: '检测18位身份证号码格式'
    },
    {
      id: '2', 
      name: '银行卡号识别',
      groupId: 'financial-card',
      category: 'financial',
      classification: '绝密',
      classificationLevel: 1,
      type: '算法验证',
      ruleType: 'builtin',
      status: 'active',
      priority: 'high',
      matchCount: 856,
      accuracy: 99.2,
      lastUpdated: '2024-01-14',
      relatedPolicies: 12,
      relatedEvents: 89,
      description: '识别各类银行卡号格式'
    },
    {
      id: '3',
      name: '手机号码检测', 
      groupId: 'personal-contact',
      category: 'personal',
      classification: '秘密',
      classificationLevel: 3,
      type: '正则表达式',
      ruleType: 'builtin',
      status: 'inactive',
      priority: 'medium',
      matchCount: 2341,
      accuracy: 96.8,
      lastUpdated: '2024-01-13',
      relatedPolicies: 5,
      relatedEvents: 234,
      description: '检测11位手机号码格式'
    },
    {
      id: '4',
      name: '企业机密文档',
      groupId: 'business-strategy',
      category: 'business', 
      classification: '绝密',
      classificationLevel: 1,
      type: '关键词匹配',
      ruleType: 'builtin',
      status: 'active',
      priority: 'critical',
      matchCount: 567,
      accuracy: 94.3,
      lastUpdated: '2024-01-12',
      relatedPolicies: 15,
      relatedEvents: 67,
      description: '检测包含机密标识的文档'
    },
    {
      id: '5',
      name: 'API密钥检测',
      groupId: 'technical-api',
      category: 'technical',
      classification: '机密',
      classificationLevel: 2,
      type: '正则表达式',
      ruleType: 'builtin',
      status: 'active',
      priority: 'high',
      matchCount: 423,
      accuracy: 97.1,
      lastUpdated: '2024-01-16',
      relatedPolicies: 6,
      relatedEvents: 45,
      description: '检测各类API密钥和访问令牌'
    },
    {
      id: '6',
      name: '员工薪资信息',
      groupId: 'internal-hr',
      category: 'internal',
      classification: '机密',
      classificationLevel: 2,
      type: '关键词匹配',
      ruleType: 'builtin',
      status: 'active',
      priority: 'medium',
      matchCount: 189,
      accuracy: 95.6,
      lastUpdated: '2024-01-11',
      relatedPolicies: 4,
      relatedEvents: 23,
      description: '检测包含薪资、绩效等敏感人事信息'
    },
    {
      id: '7',
      name: '项目代号检测',
      groupId: 'custom-project',
      category: 'custom',
      classification: '机密',
      classificationLevel: 2,
      type: '关键词匹配',
      ruleType: 'custom',
      status: 'active',
      priority: 'high',
      matchCount: 89,
      accuracy: 96.2,
      lastUpdated: '2024-01-16',
      relatedPolicies: 3,
      relatedEvents: 12,
      description: '检测项目内部代号和敏感信息'
    },
    {
      id: '8',
      name: '部门内部文档',
      groupId: 'custom-department',
      category: 'custom',
      classification: '秘密',
      classificationLevel: 3,
      type: '正则表达式',
      ruleType: 'custom',
      status: 'active',
      priority: 'medium',
      matchCount: 156,
      accuracy: 94.8,
      lastUpdated: '2024-01-15',
      relatedPolicies: 2,
      relatedEvents: 8,
      description: '检测部门专用文档格式'
    }
  ];

  // 桌面应用模拟数据
  const desktopApps = [
    {
      id: '1',
      name: '微信',
      category: '聊天软件',
      winSupport: {
        fileAudit: true,
        fileBlock: true,
        channelBlock: true
      },
      macSupport: {
        fileAudit: true,
        fileBlock: false
      },
      status: 'active'
    },
    {
      id: '2',
      name: '腾讯文档',
      category: '云文档软件',
      winSupport: {
        fileAudit: true,
        fileBlock: true,
        channelBlock: false
      },
      macSupport: {
        fileAudit: true,
        fileBlock: true
      },
      status: 'active'
    },
    {
      id: '3',
      name: 'PowerShell',
      category: '命令行软件',
      winSupport: {
        fileAudit: true,
        fileBlock: false,
        channelBlock: true
      },
      macSupport: {
        fileAudit: false,
        fileBlock: false
      },
      status: 'inactive'
    },
    {
      id: '4',
      name: 'TeamViewer',
      category: '远程控制软件',
      winSupport: {
        fileAudit: true,
        fileBlock: true,
        channelBlock: true
      },
      macSupport: {
        fileAudit: true,
        fileBlock: false
      },
      status: 'active'
    },
    {
      id: '5',
      name: 'ChatGPT',
      category: 'AI聊天软件',
      winSupport: {
        fileAudit: true,
        fileBlock: false,
        channelBlock: true
      },
      macSupport: {
        fileAudit: true,
        fileBlock: true
      },
      status: 'active'
    }
  ];

  // 应用分类选项
  const appCategories = [
    { value: 'all', label: '全部分类' },
    { value: '聊天软件', label: '聊天软件' },
    { value: '云文档软件', label: '云文档软件' },
    { value: '命令行软件', label: '命令行软件' },
    { value: '远程控制软件', label: '远程控制软件' },
    { value: 'AI聊天软件', label: 'AI聊天软件' }
  ];

  // 外发通道应用分类
  const outboundCategories = [
    { id: '聊天软件', name: '聊天软件', icon: MessageSquare, count: 8 },
    { id: '网盘软件', name: '网盘软件', icon: Database, count: 6 },
    { id: '邮箱软件', name: '邮箱软件', icon: Globe, count: 5 },
    { id: '云笔记软件', name: '云笔记软件', icon: BookOpen, count: 4 },
    { id: '云文档软件', name: '云文档软件', icon: FileSpreadsheet, count: 7 },
    { id: '文件传输工具', name: '文件传输工具', icon: Upload, count: 3 },
    { id: '命令行工具', name: '命令行工具', icon: Terminal, count: 4 },
    { id: '远程控制软件', name: '远程控制软件', icon: Wifi, count: 5 },
    { id: '终端通道', name: '终端通道', icon: HardDrive, count: 5 },
    { id: 'AI聊天工具', name: 'AI聊天工具', icon: Bot, count: 6 },
    { id: 'AI创作工具', name: 'AI创作工具', icon: Edit, count: 4 },
    { id: 'AI办公工具', name: 'AI办公工具', icon: Settings, count: 3 }
  ];

  // 外发通道应用数据
  const outboundApps = {
    '聊天软件': [
      {
        id: '1',
        name: '微信',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: true, channelBlock: false },
        versions: ['桌面版', '网页版'],
        createType: '内置'
      },
      {
        id: '2',
        name: 'QQ',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: false, channelBlock: false },
        versions: ['桌面版'],
        createType: '内置'
      },
      {
        id: '3',
        name: '钉钉',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        versions: ['桌面版', '网页版'],
        createType: '自定义'
      }
    ],
    '网盘软件': [
      {
        id: '4',
        name: '百度网盘',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: true, channelBlock: false },
        versions: ['桌面版', '网页版'],
        createType: '内置'
      },
      {
        id: '5',
        name: '腾讯微云',
        winSupport: { fileAudit: true, fileBlock: false, channelBlock: true },
        macSupport: { fileAudit: false, fileBlock: false, channelBlock: false },
        versions: ['网页版'],
        createType: '内置'
      }
    ],
    '邮箱软件': [
      {
        id: '6',
        name: 'Outlook',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        versions: ['桌面版', '网页版'],
        createType: '内置'
      }
    ],
    '云笔记软件': [
      {
        id: '7',
        name: '有道云笔记',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: false },
        macSupport: { fileAudit: true, fileBlock: false, channelBlock: false },
        versions: ['桌面版', '网页版'],
        createType: '自定义'
      }
    ],
    '云文档软件': [
      {
        id: '8',
        name: '腾讯文档',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: true, channelBlock: false },
        versions: ['网页版'],
        createType: '内置'
      }
    ],
    '文件传输工具': [
      {
        id: '9',
        name: 'FileZilla',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: false, channelBlock: true },
        versions: ['桌面版'],
        createType: '自定义'
      }
    ],
    '命令行工具': [
      {
        id: '10',
        name: 'PowerShell',
        winSupport: { fileAudit: true, fileBlock: false, channelBlock: true },
        macSupport: { fileAudit: false, fileBlock: false, channelBlock: false },
        versions: ['桌面版'],
        createType: '内置'
      }
    ],
    '远程控制软件': [
      {
        id: '11',
        name: 'TeamViewer',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: false, channelBlock: true },
        versions: ['桌面版'],
        createType: '内置'
      }
    ],
    '终端通道': [
      {
        id: '15',
        name: 'USB存储设备',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        versions: ['硬件设备'],
        createType: '内置'
      },
      {
        id: '16',
        name: '移动硬盘',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        versions: ['硬件设备'],
        createType: '内置'
      },
      {
        id: '17',
        name: 'SD卡',
        winSupport: { fileAudit: true, fileBlock: false, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: false, channelBlock: true },
        versions: ['硬件设备'],
        createType: '内置'
      },
      {
        id: '18',
        name: '网络打印机',
        winSupport: { fileAudit: false, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: false, fileBlock: true, channelBlock: true },
        versions: ['网络设备'],
        createType: '自定义'
      },
      {
        id: '19',
        name: '蓝牙设备',
        winSupport: { fileAudit: false, fileBlock: false, channelBlock: true },
        macSupport: { fileAudit: false, fileBlock: false, channelBlock: true },
        versions: ['无线设备'],
        createType: '自定义'
      }
    ],
    'AI聊天工具': [
      {
        id: '12',
        name: 'ChatGPT',
        winSupport: { fileAudit: true, fileBlock: true, channelBlock: true },
        macSupport: { fileAudit: true, fileBlock: true, channelBlock: false },
        versions: ['网页版'],
        createType: '自定义'
      }
    ],
    'AI创作工具': [
      {
        id: '13',
        name: 'Midjourney',
        winSupport: { fileAudit: false, fileBlock: false, channelBlock: true },
        macSupport: { fileAudit: false, fileBlock: false, channelBlock: true },
        versions: ['网页版'],
        createType: '自定义'
      }
    ],
    'AI办公工具': [
      {
        id: '14',
        name: 'Notion AI',
        winSupport: { fileAudit: true, fileBlock: false, channelBlock: false },
        macSupport: { fileAudit: true, fileBlock: false, channelBlock: false },
        versions: ['桌面版', '网页版'],
        createType: '自定义'
      }
    ]
  };

  // 内网地址分类数据
  const intranetCategories = [
    { id: 'intranet-address', name: '内网地址', icon: Wifi, count: 12 },
    { id: 'intranet-email', name: '内网邮箱', icon: Globe, count: 8 }
  ];

  // 内网域名数据
  const intranetDomains = {
    'intranet-address': [
      {
        id: '1',
        domain: 'internal.company.com',
        type: '内网地址',
        createType: '内置',
        createTime: '2024-01-15 10:30:00',
        lastModified: '2024-01-15 10:30:00'
      },
      {
        id: '2',
        domain: 'dev.internal.com',
        type: '内网地址',
        createType: '自定义',
        createTime: '2024-01-14 14:20:00',
        lastModified: '2024-01-16 09:15:00'
      },
      {
        id: '3',
        domain: '192.168.1.0/24',
        type: '内网地址',
        createType: '内置',
        createTime: '2024-01-10 16:45:00',
        lastModified: '2024-01-10 16:45:00'
      }
    ],
    'intranet-email': [
      {
        id: '4',
        domain: 'mail.company.com',
        type: '内网邮箱',
        createType: '内置',
        createTime: '2024-01-12 11:20:00',
        lastModified: '2024-01-12 11:20:00'
      },
      {
        id: '5',
        domain: 'exchange.internal.com',
        type: '内网邮箱',
        createType: '自定义',
        createTime: '2024-01-13 15:30:00',
        lastModified: '2024-01-15 08:45:00'
      }
    ]
  };

  // 文件类型数据已移至useState中

  const [expandedCategories, setExpandedCategories] = useState(new Set(['1']));
  const [showAddFileTypeModal, setShowAddFileTypeModal] = useState(false);
  const [editingFileType, setEditingFileType] = useState<any>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletingFileType, setDeletingFileType] = useState<any>(null);

  const [newFileType, setNewFileType] = useState({
    category: '',
    subType: '',
    extension: ''
  });

  const [fileTypeCategories, setFileTypeCategories] = useState([
    {
      id: '1',
      name: 'Office文档',
      type: 'builtin',
      enabled: true,
      riskLevel: 'high',
      scanDepth: 'deep',
      maxFileSize: '100MB',
      description: '微软Office系列文档，包含Word、Excel、PowerPoint等格式',
      formats: [
        { 
          id: '1-1', 
          name: 'Word文档', 
          extensions: ['.doc', '.docx', '.docm', '.dotx'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'high',
          scanDepth: 'deep',
          maxFileSize: '50MB'
        },
        { 
          id: '1-2', 
          name: 'Excel表格', 
          extensions: ['.xls', '.xlsx', '.xlsm', '.xltx'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'high',
          scanDepth: 'deep',
          maxFileSize: '100MB'
        },
        { 
          id: '1-3', 
          name: 'PowerPoint演示', 
          extensions: ['.ppt', '.pptx', '.pptm', '.potx'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '200MB'
        },
        { 
          id: '1-4', 
          name: 'Visio图表', 
          extensions: ['.vsd', '.vsdx', '.vsdm'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '50MB'
        }
      ]
    },
    {
      id: '2',
      name: '图片文件',
      type: 'builtin',
      enabled: true,
      riskLevel: 'medium',
      scanDepth: 'ocr',
      maxFileSize: '50MB',
      description: '各种格式的图片文件，支持OCR文字识别检测',
      formats: [
        { 
          id: '2-1', 
          name: 'JPEG图片', 
          extensions: ['.jpg', '.jpeg'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'ocr',
          maxFileSize: '20MB'
        },
        { 
          id: '2-2', 
          name: 'PNG图片', 
          extensions: ['.png'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'ocr',
          maxFileSize: '20MB'
        },
        { 
          id: '2-3', 
          name: 'GIF图片', 
          extensions: ['.gif'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'low',
          scanDepth: 'surface',
          maxFileSize: '10MB'
        },
        { 
          id: '2-4', 
          name: 'BMP图片', 
          extensions: ['.bmp'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'low',
          scanDepth: 'ocr',
          maxFileSize: '50MB'
        },
        { 
          id: '2-5', 
          name: 'TIFF图片', 
          extensions: ['.tiff', '.tif'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'ocr',
          maxFileSize: '100MB'
        },
        { 
          id: '2-6', 
          name: 'SVG矢量图', 
          extensions: ['.svg'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'low',
          scanDepth: 'content',
          maxFileSize: '5MB'
        }
      ]
    },
    {
      id: '3',
      name: 'PDF文档',
      type: 'builtin',
      enabled: true,
      riskLevel: 'high',
      scanDepth: 'deep',
      maxFileSize: '200MB',
      description: 'Adobe PDF格式文档，支持文本提取和OCR识别',
      formats: [
        { 
          id: '3-1', 
          name: 'PDF文档', 
          extensions: ['.pdf'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'high',
          scanDepth: 'deep',
          maxFileSize: '200MB'
        }
      ]
    },
    {
      id: '4',
      name: '压缩文件',
      type: 'builtin',
      enabled: true,
      riskLevel: 'high',
      scanDepth: 'extract',
      maxFileSize: '500MB',
      description: '各种压缩格式文件，支持解压后内容检测',
      formats: [
        { 
          id: '4-1', 
          name: 'ZIP压缩包', 
          extensions: ['.zip'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'high',
          scanDepth: 'extract',
          maxFileSize: '500MB'
        },
        { 
          id: '4-2', 
          name: 'RAR压缩包', 
          extensions: ['.rar'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'high',
          scanDepth: 'extract',
          maxFileSize: '500MB'
        },
        { 
          id: '4-3', 
          name: '7Z压缩包', 
          extensions: ['.7z'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'high',
          scanDepth: 'extract',
          maxFileSize: '500MB'
        },
        { 
          id: '4-4', 
          name: 'TAR压缩包', 
          extensions: ['.tar', '.tar.gz', '.tgz', '.tar.bz2', '.tbz2'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'extract',
          maxFileSize: '1GB'
        },
        { 
          id: '4-5', 
          name: 'GZIP压缩包', 
          extensions: ['.gz', '.gzip'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'extract',
          maxFileSize: '200MB'
        },
        { 
          id: '4-6', 
          name: 'CAB压缩包', 
          extensions: ['.cab'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'extract',
          maxFileSize: '100MB'
        }
      ]
    },
    {
      id: '5',
      name: '代码文件',
      type: 'builtin',
      enabled: false,
      riskLevel: 'medium',
      scanDepth: 'content',
      maxFileSize: '10MB',
      description: '各种编程语言源代码文件',
      formats: [
        { 
          id: '5-1', 
          name: 'Java源码', 
          extensions: ['.java'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '5MB'
        },
        { 
          id: '5-2', 
          name: 'Python源码', 
          extensions: ['.py', '.pyw'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '5MB'
        },
        { 
          id: '5-3', 
          name: 'JavaScript源码', 
          extensions: ['.js', '.jsx', '.ts', '.tsx'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '5MB'
        },
        { 
          id: '5-4', 
          name: 'C/C++源码', 
          extensions: ['.c', '.cpp', '.h', '.hpp'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '5MB'
        },
        { 
          id: '5-5', 
          name: 'HTML/CSS文件', 
          extensions: ['.html', '.htm', '.css'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'low',
          scanDepth: 'content',
          maxFileSize: '5MB'
        },
        { 
          id: '5-6', 
          name: 'Go源码', 
          extensions: ['.go'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '5MB'
        },
        { 
          id: '5-7', 
          name: 'Rust源码', 
          extensions: ['.rs'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '5MB'
        },
        { 
          id: '5-8', 
          name: 'PHP源码', 
          extensions: ['.php', '.php3', '.php4', '.php5'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '5MB'
        }
      ]
    },
    {
      id: '6',
      name: '文本文件',
      type: 'builtin',
      enabled: true,
      riskLevel: 'medium',
      scanDepth: 'content',
      maxFileSize: '50MB',
      description: '纯文本和富文本格式文件',
      formats: [
        { 
          id: '6-1', 
          name: '纯文本文件', 
          extensions: ['.txt'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '50MB'
        },
        { 
          id: '6-2', 
          name: 'RTF富文本', 
          extensions: ['.rtf'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '20MB'
        },
        { 
          id: '6-3', 
          name: 'CSV数据文件', 
          extensions: ['.csv'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'high',
          scanDepth: 'content',
          maxFileSize: '100MB'
        },
        { 
          id: '6-4', 
          name: 'XML文件', 
          extensions: ['.xml'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '20MB'
        },
        { 
          id: '6-5', 
          name: 'JSON文件', 
          extensions: ['.json'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '20MB'
        },
        { 
          id: '6-6', 
          name: 'YAML文件', 
          extensions: ['.yaml', '.yml'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '10MB'
        },
        { 
          id: '6-7', 
          name: 'INI配置文件', 
          extensions: ['.ini', '.cfg', '.conf'], 
          enabled: false, 
          type: 'builtin',
          riskLevel: 'medium',
          scanDepth: 'content',
          maxFileSize: '5MB'
        },
        { 
          id: '6-8', 
          name: 'LOG日志文件', 
          extensions: ['.log', '.logs'], 
          enabled: true, 
          type: 'builtin',
          riskLevel: 'high',
          scanDepth: 'content',
          maxFileSize: '100MB'
        }
      ]
    },
    {
      id: '7',
      name: '企业专用格式',
      type: 'custom',
      enabled: true,
      riskLevel: 'high',
      scanDepth: 'deep',
      maxFileSize: '100MB',
      description: '企业内部自定义的文件格式',
      formats: [
        { 
          id: '7-1', 
          name: '财务报表模板', 
          extensions: ['.fin', '.rpt'], 
          enabled: true, 
          type: 'custom',
          riskLevel: 'high',
          scanDepth: 'deep',
          maxFileSize: '50MB'
        },
        { 
          id: '7-2', 
          name: '合同模板', 
          extensions: ['.contract'], 
          enabled: true, 
          type: 'custom',
          riskLevel: 'high',
          scanDepth: 'deep',
          maxFileSize: '20MB'
        }
      ]
    }
  ]);

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const handleDeleteFormat = (categoryId: string, formatId: string) => {
    console.log('Delete format:', categoryId, formatId);
  };

  const handleAddFileType = () => {
    if (!newFileType.category || !newFileType.subType || !newFileType.extension) {
      alert('请填写完整信息');
      return;
    }

    // 生成新的扩展名ID
    const newExtensionId = Date.now().toString();
    
    // 创建新的扩展名对象
    const newExtension = {
      id: newExtensionId,
      extension: newFileType.extension.startsWith('.') ? newFileType.extension : '.' + newFileType.extension,
      description: `自定义${newFileType.extension}文件`,
      contentRecognition: false, // 默认不支持内容识别
      createType: 'custom', // 创建类型为自定义
      clipboardCopy: false, // 剪贴板复制管控不支持
      clipboardPaste: false, // 剪贴板粘贴管控不支持
      categoryId: newFileType.category,
      formatId: newFileType.subType
    };

    if (editingFileType) {
      // 编辑模式：更新现有扩展名
      setFileTypeCategories(prev => 
        prev.map(category => ({
          ...category,
          formats: category.formats.map(format => ({
            ...format,
            extensions: format.extensions.map(ext => 
              ext === editingFileType.extension ? newFileType.extension.startsWith('.') ? newFileType.extension : '.' + newFileType.extension : ext
            )
          }))
        }))
      );
    } else {
      // 添加模式：在对应的子类型中添加新扩展名
      setFileTypeCategories(prev => 
        prev.map(category => {
          if (category.id === newFileType.category) {
            return {
              ...category,
              formats: category.formats.map(format => {
                if (format.id === newFileType.subType) {
                  return {
                    ...format,
                    extensions: [...format.extensions, newExtension.extension]
                  };
                }
                return format;
              })
            };
          }
          return category;
        })
      );
    }

    // 关闭弹窗并重置表单
    setShowAddFileTypeModal(false);
    setEditingFileType(null);
    setNewFileType({ category: '', subType: '', extension: '' });
  };

  // 编辑文件类型
  const handleEditFileType = (extension: any) => {
    // 找到对应的分类和子类型
    let categoryId = '';
    let formatId = '';
    
    fileTypeCategories.forEach(category => {
      category.formats.forEach(format => {
        if (format.extensions.includes(extension.extension)) {
          categoryId = category.id;
          formatId = format.id;
        }
      });
    });
    
    setEditingFileType(extension);
    setNewFileType({
      category: categoryId,
      subType: formatId,
      extension: extension.extension.startsWith('.') ? extension.extension.substring(1) : extension.extension
    });
    setShowAddFileTypeModal(true);
  };

  // 删除文件类型
  const handleDeleteFileType = (extension: any) => {
    setDeletingFileType(extension);
    setShowDeleteConfirm(true);
  };

  // 确认删除
  const confirmDeleteFileType = () => {
    if (!deletingFileType) return;
    
    setFileTypeCategories(prev => 
      prev.map(category => ({
        ...category,
        formats: category.formats.map(format => ({
          ...format,
          extensions: format.extensions.filter(ext => ext !== deletingFileType.extension)
        }))
      }))
    );
    
    setShowDeleteConfirm(false);
    setDeletingFileType(null);
  };



  // 这些函数已经不再需要，因为新的表单结构不使用formats数组
  // const addFormatField = (type: 'fileType') => { ... }
  // const removeFormatField = (type: 'fileType', index: number) => { ... }
  // const updateFormatField = (type: 'fileType', index: number, value: string) => { ... }

  // 敏感词配置相关状态
  const [showKeywordModal, setShowKeywordModal] = useState(false);
  const [showDictionaryModal, setShowDictionaryModal] = useState(false);
  const [showRegexModal, setShowRegexModal] = useState(false);
  const [editingKeyword, setEditingKeyword] = useState<any>(null);
  const [editingDictionary, setEditingDictionary] = useState<any>(null);
  const [editingRegex, setEditingRegex] = useState<any>(null);

  // 敏感词数据（统一数据结构）
  const sensitiveWords = [
    {
      id: '1',
      name: '身份证号检测',
      category: 'personal',
      type: '正则表达式',
      description: '检测18位身份证号码格式',
      lastModified: '2024-01-15',
      createType: 'builtin'
    },
    {
      id: '2',
      name: '银行卡号识别',
      category: 'financial',
      type: '算法',
      description: '智能识别各类银行卡号格式',
      lastModified: '2024-01-14',
      createType: 'builtin'
    },
    {
      id: '3',
      name: '手机号码',
      category: 'personal',
      type: '关键字',
      description: '检测11位手机号码',
      lastModified: '2024-01-13',
      createType: 'builtin'
    },
    {
      id: '4',
      name: '金融敏感词典',
      category: 'financial',
      type: '字典',
      description: '包含银行、金融、支付等相关敏感词汇',
      lastModified: '2024-01-12',
      createType: 'builtin'
    },
    {
      id: '5',
      name: '商业机密关键词',
      category: 'business',
      type: '关键字',
      description: '公司商业机密相关关键词',
      lastModified: '2024-01-11',
      createType: 'custom'
    },
    {
      id: '6',
      name: '技术文档词典',
      category: 'technical',
      type: '字典',
      description: '技术文档、API、密钥等敏感词汇',
      lastModified: '2024-01-10',
      createType: 'builtin'
    },
    {
      id: '7',
      name: '邮箱地址检测',
      category: 'personal',
      type: '正则表达式',
      description: '检测标准邮箱地址格式',
      lastModified: '2024-01-09',
      createType: 'builtin'
    },
    {
      id: '8',
      name: '人事信息识别',
      category: 'internal',
      type: '算法',
      description: '智能识别员工信息、薪资、绩效等',
      lastModified: '2024-01-08',
      createType: 'custom'
    }
  ];

  // 字典数据
  const dictionaries = [
    {
      id: '1',
      name: '金融敏感词典',
      description: '包含银行、金融、支付等相关敏感词汇',
      wordCount: 1245,
      fileSize: '156KB',
      createType: 'builtin',
      updateTime: '2024-01-15',
      status: 'active'
    },
    {
      id: '2',
      name: '技术机密词典',
      description: '包含技术文档、API、密钥等技术敏感词汇',
      wordCount: 856,
      fileSize: '98KB',
      createType: 'builtin',
      updateTime: '2024-01-14',
      status: 'active'
    },
    {
      id: '3',
      name: '人事信息词典',
      description: '包含员工信息、薪资、绩效等人事敏感词汇',
      wordCount: 567,
      fileSize: '67KB',
      createType: 'custom',
      updateTime: '2024-01-13',
      status: 'inactive'
    }
  ];

  // 正则表达式数据
  const regexRules = [
    {
      id: '1',
      name: '手机号码检测',
      pattern: '^1[3-9]\\d{9}$',
      description: '检测11位中国大陆手机号码',
      example: '13812345678',
      sensitiveLevel: 'medium',
      createType: 'builtin',
      createTime: '2024-01-15',
      status: 'active'
    },
    {
      id: '2',
      name: '邮箱地址检测',
      pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
      description: '检测标准邮箱地址格式',
      example: 'user@example.com',
      sensitiveLevel: 'low',
      createType: 'builtin',
      createTime: '2024-01-14',
      status: 'active'
    },
    {
      id: '3',
      name: 'IP地址检测',
      pattern: '^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$',
      description: '检测IPv4地址格式',
      example: '192.168.1.1',
      sensitiveLevel: 'medium',
      createType: 'custom',
      createTime: '2024-01-13',
      status: 'active'
    }
  ];

  const [keywordSearchTerm, setKeywordSearchTerm] = useState('');
  const [dictionarySearchTerm, setDictionarySearchTerm] = useState('');
  const [regexSearchTerm, setRegexSearchTerm] = useState('');

  // 过滤函数
  const filteredKeywords = sensitiveWords.filter(word => {
    const matchesSearch = word.name.toLowerCase().includes(keywordSearchTerm.toLowerCase());
    const matchesCategory = activeKeywordTab === 'all' || word.category === activeKeywordTab;
    return matchesSearch && matchesCategory;
  });

  const filteredDictionaries = dictionaries.filter(dict =>
    dict.name.toLowerCase().includes(dictionarySearchTerm.toLowerCase())
  );

  const filteredRegexRules = regexRules.filter(rule =>
    rule.name.toLowerCase().includes(regexSearchTerm.toLowerCase())
  );

  // 获取敏感级别颜色
  const getSensitiveLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  // 获取敏感级别中文名称
  const getSensitiveLevelName = (level: string) => {
    switch (level) {
      case 'high': return '高';
      case 'medium': return '中';
      case 'low': return '低';
      default: return '未知';
    }
  };

  const classificationLevels = [
    {
      id: '1',
      name: '绝密',
      level: 1,
      color: '#ef4444',
      description: '最高机密级别，严禁外传',
      ruleCount: 12,
      autoClassify: true
    },
    {
      id: '2', 
      name: '机密',
      level: 2,
      color: '#f97316',
      description: '重要机密信息，限制访问',
      ruleCount: 28,
      autoClassify: true
    },
    {
      id: '3',
      name: '秘密',
      level: 3,
      color: '#eab308',
      description: '一般机密信息，内部使用',
      ruleCount: 45,
      autoClassify: false
    },
    {
      id: '4',
      name: '内部',
      level: 4,
      color: '#22c55e',
      description: '内部信息，员工可见',
      ruleCount: 67,
      autoClassify: false
    },
    {
      id: '5',
      name: '公开',
      level: 5,
      color: '#6b7280',
      description: '公开信息，无限制',
      ruleCount: 23,
      autoClassify: true
    }
  ];

  const tabs = [
    { id: 'rules', name: '规则配置', icon: <Settings size={16} /> },
    { id: 'filetypes', name: '文件类型配置', icon: <FileText size={16} /> },
    { id: 'keywords', name: '敏感词配置', icon: <Tag size={16} /> },
    { id: 'classification', name: '分级配置', icon: <Layers size={16} /> },
    { id: 'desktopapps', name: '通道配置', icon: <Monitor size={16} /> }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-red-50';
      case 'high': return 'text-orange-600 bg-orange-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'text-green-600 bg-green-50' : 'text-gray-600 bg-gray-50';
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getClassificationColor = (level: number) => {
    switch (level) {
      case 1: return 'text-red-600 bg-red-50'; // 绝密
      case 2: return 'text-orange-600 bg-orange-50'; // 机密
      case 3: return 'text-yellow-600 bg-yellow-50'; // 秘密
      case 4: return 'text-green-600 bg-green-50'; // 内部
      case 5: return 'text-gray-600 bg-gray-50'; // 公开
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  // 规则组相关函数
  const toggleGroupExpansion = (groupId: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  // 获取当前选中文件类型分类的文件后缀列表
  const getCurrentFileExtensions = () => {
    let extensions: any[] = [];
    
    if (selectedFileTypeCategory === 'all') {
      // 显示所有分类的所有后缀
      fileTypeCategories.forEach((category: any) => {
        category.formats.forEach((format: any) => {
          format.extensions.forEach((ext: string) => {
            extensions.push({
              id: `${format.id}-${ext}`,
              extension: ext,
              description: `${format.name} (${category.name})`,
              contentRecognition: format.scanDepth === 'deep' || format.scanDepth === 'content' || format.scanDepth === 'ocr',
              createType: format.type === 'builtin' ? '内置' : '自定义',
              clipboardCopy: format.enabled,
              clipboardPaste: format.enabled,
              formatId: format.id,
              categoryId: category.id
            });
          });
        });
      });
    } else if (selectedFileFormat) {
      // 显示特定子类别的后缀
      const selectedCategory = fileTypeCategories.find(cat => cat.id === selectedFileTypeCategory);
      if (selectedCategory) {
        const selectedFormat = selectedCategory.formats.find(format => format.id === selectedFileFormat);
        if (selectedFormat) {
          selectedFormat.extensions.forEach((ext: string) => {
            extensions.push({
              id: `${selectedFormat.id}-${ext}`,
              extension: ext,
              description: selectedFormat.name,
              contentRecognition: selectedFormat.scanDepth === 'deep' || selectedFormat.scanDepth === 'content' || selectedFormat.scanDepth === 'ocr',
              createType: selectedFormat.type === 'builtin' ? '内置' : '自定义',
              clipboardCopy: selectedFormat.enabled,
              clipboardPaste: selectedFormat.enabled,
              formatId: selectedFormat.id,
              categoryId: selectedFileTypeCategory
            });
          });
        }
      }
    } else {
      // 显示该分类下所有格式的后缀
      const selectedCategory = fileTypeCategories.find(cat => cat.id === selectedFileTypeCategory);
      if (selectedCategory) {
        selectedCategory.formats.forEach((format: any) => {
          format.extensions.forEach((ext: string) => {
            extensions.push({
              id: `${format.id}-${ext}`,
              extension: ext,
              description: format.name,
              contentRecognition: format.scanDepth === 'deep' || format.scanDepth === 'content' || format.scanDepth === 'ocr',
              createType: format.type === 'builtin' ? '内置' : '自定义',
              clipboardCopy: format.enabled,
              clipboardPaste: format.enabled,
              formatId: format.id,
              categoryId: selectedFileTypeCategory
            });
          });
        });
      }
    }
    
    // 按搜索词过滤
    if (fileExtensionSearchTerm) {
      return extensions.filter(ext => 
        ext.extension.toLowerCase().includes(fileExtensionSearchTerm.toLowerCase()) ||
        ext.description.toLowerCase().includes(fileExtensionSearchTerm.toLowerCase())
      );
    }
    
    return extensions;
  };

  // 获取分页后的文件后缀数据
  const getPaginatedFileExtensions = () => {
    const allExtensions = getCurrentFileExtensions();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return allExtensions.slice(startIndex, endIndex);
  };

  // 获取总页数
  const getTotalPages = () => {
    const totalItems = getCurrentFileExtensions().length;
    return Math.ceil(totalItems / itemsPerPage);
  };

  // 重置分页到第一页（当搜索或分类改变时）
  const resetPagination = () => {
    setCurrentPage(1);
  };

  // 当搜索词或分类改变时重置分页
  React.useEffect(() => {
    resetPagination();
  }, [fileExtensionSearchTerm, selectedFileTypeCategory, selectedFileFormat]);

  const getFilteredRules = () => {
    let filtered = sensitiveRules;
    
    // 按规则组过滤
    if (selectedRuleGroup !== 'all') {
      const group = ruleGroups.find(g => g.id === selectedRuleGroup);
      if (group && group.children.length > 0) {
        const childIds = group.children.map(child => child.id);
        filtered = filtered.filter(rule => childIds.includes(rule.groupId));
      } else {
        filtered = filtered.filter(rule => rule.groupId.startsWith(selectedRuleGroup));
      }
    }
    
    // 按搜索词过滤
    if (searchTerm) {
      filtered = filtered.filter(rule => 
        rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rule.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  };

  const renderRulesTab = () => {
    const filteredRules = getFilteredRules();
    
    return (
      <div className="flex h-[calc(100vh-200px)] gap-6">
        {/* 左侧规则组树状结构 */}
        <div className="w-80 bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">规则组管理</h3>
                <p className="text-sm text-gray-600 mt-1">选择规则组分类</p>
              </div>
              <button 
                onClick={() => setShowAddGroupModal(true)}
                className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-sm border border-blue-200"
                title="添加规则组"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-3">
              {ruleGroups.map((group) => (
                <div key={group.id}>
                  <button 
                    className={`w-full flex items-center justify-between p-4 rounded-lg text-left transition-all duration-200 group ${
                      selectedRuleGroup === group.id 
                        ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-md ring-1 ring-blue-100' 
                        : 'hover:bg-gray-50 hover:shadow-sm text-gray-700 border border-gray-100 hover:border-gray-200'
                    }`}
                    onClick={() => setSelectedRuleGroup(group.id)}
                  >
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      {group.children.length > 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleGroupExpansion(group.id);
                          }}
                          className="p-0.5 hover:bg-gray-200 rounded transition-colors"
                        >
                          {expandedGroups.includes(group.id) ? (
                            <ChevronDown size={16} className={`transition-colors ${
                              selectedRuleGroup === group.id ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-600'
                            }`} />
                          ) : (
                            <ChevronRight size={16} className={`transition-colors ${
                              selectedRuleGroup === group.id ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-600'
                            }`} />
                          )}
                        </button>
                      )}
                      <div className={`flex-shrink-0 transition-colors ${
                        selectedRuleGroup === group.id ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-600'
                      }`}>
                        {group.icon}
                      </div>
                      <span className="font-semibold truncate">{group.name}</span>
                      {group.type === 'custom' && (
                        <span className="text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full font-medium ml-2">
                          自定义
                        </span>
                      )}
                    </div>
                    <span className={`text-sm px-3 py-1 rounded-full flex-shrink-0 ml-2 font-medium text-right ${
                      selectedRuleGroup === group.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                    }`}>
                      {group.count}
                    </span>
                  </button>
                  
                  {/* 子分组 */}
                  {group.children.length > 0 && expandedGroups.includes(group.id) && (
                    <div className="ml-8 mt-3 space-y-2">
                      {group.children.map((child) => (
                        <button
                          key={child.id}
                          className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 group ${
                            selectedRuleGroup === child.id 
                              ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm ring-1 ring-blue-50' 
                              : 'hover:bg-gray-50 text-gray-600 border border-gray-100 hover:border-gray-200 hover:shadow-sm'
                          }`}
                          onClick={() => setSelectedRuleGroup(child.id)}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-2 h-2 rounded-full transition-colors ${
                              selectedRuleGroup === child.id ? 'bg-blue-500' : 'bg-gray-400 group-hover:bg-gray-500'
                            }`}></div>
                            <span className="text-sm font-medium truncate">{child.name}</span>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ml-2 font-medium text-right ${
                            selectedRuleGroup === child.id
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                          }`}>
                            {child.count}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* 右侧规则列表 */}
        <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
          {/* 搜索和操作区域 */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">规则列表</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedRuleGroup === 'all' ? '全部规则' : 
                   ruleGroups.find(g => g.id === selectedRuleGroup)?.name || 
                   ruleGroups.find(g => g.children.some(c => c.id === selectedRuleGroup))?.children.find(c => c.id === selectedRuleGroup)?.name
                  } · 共 {filteredRules.length} 条规则
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors">
                  <Plus size={16} />
                  <span>新建规则</span>
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2 transition-colors">
                  <Upload size={16} />
                  <span>导入规则</span>
                </button>
              </div>
            </div>
            
            {/* 搜索框 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="搜索规则名称或描述..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>
          </div>
          
          {/* 规则表格 */}
          <div className="flex-1 overflow-auto">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <input type="checkbox" className="rounded" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">规则名称</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">类型</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">分类分级</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">更新时间</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">关联策略数</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">关联事件数</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRules.map((rule) => (
                  <tr key={rule.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input type="checkbox" className="rounded" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{rule.name}</div>
                        <div className="text-sm text-gray-500">{rule.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        rule.ruleType === 'custom' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {rule.ruleType === 'custom' ? '自定义' : '内置'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getClassificationColor(rule.classificationLevel)}`}>
                        {rule.classification}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {rule.lastUpdated}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900 font-medium">{rule.relatedPolicies}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900 font-medium">{rule.relatedEvents}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-3">
                        <button
                          className={`transition-colors ${
                            rule.ruleType === 'custom'
                              ? 'text-blue-600 hover:text-blue-900 cursor-pointer'
                              : 'text-gray-400 cursor-not-allowed'
                          }`}
                          title={rule.ruleType === 'custom' ? '编辑规则' : '内置规则不可编辑'}
                          disabled={rule.ruleType !== 'custom'}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className="text-green-600 hover:text-green-900 transition-colors"
                          title="查看详情"
                        >
                          <Eye size={16} />
                        </button>
                        {rule.ruleType === 'custom' && (
                          <button
                            className="text-red-600 hover:text-red-900 transition-colors"
                            title="删除规则"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredRules.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-2">
                  <Search size={48} className="mx-auto" />
                </div>
                <p className="text-gray-500">暂无匹配的规则</p>
                <p className="text-sm text-gray-400 mt-1">请尝试调整搜索条件或选择其他规则组</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderFileTypesTab = () => {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">文件类型配置</h3>
                <p className="text-sm text-gray-600 mt-1">配置文件类型检测规则，管理文件后缀和内容识别策略</p>
              </div>
            </div>
          </div>
          
          <div className="flex min-h-[600px] max-h-[800px] border border-gray-200 rounded-lg overflow-hidden">
            {/* 左侧文件类型树结构 */}
            <div className="w-80 border-r border-gray-200 bg-white flex-shrink-0">
              <div className="p-6 h-full overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">文件类型</h4>
                    <p className="text-sm text-gray-600 mt-1">选择文件类型分类</p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-sm border border-blue-200">
                    <Plus size={16} />
                  </button>
                </div>
                <div className="space-y-3">
                  {/* 全部选项 */}
                  <button
                    onClick={() => {
                      setSelectedFileTypeCategory('all');
                      setSelectedFileFormat('');
                    }}
                    className={`w-full flex items-center justify-between p-4 rounded-lg text-left transition-all duration-200 group ${
                      selectedFileTypeCategory === 'all'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-md ring-1 ring-blue-100'
                        : 'hover:bg-gray-50 hover:shadow-sm text-gray-700 border border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <FolderOpen size={18} className={`flex-shrink-0 transition-colors ${
                        selectedFileTypeCategory === 'all' ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-600'
                      }`} />
                      <span className="font-semibold truncate">全部</span>
                    </div>
                    <span className={`text-sm px-3 py-1 rounded-full flex-shrink-0 ml-2 font-medium text-right ${
                      selectedFileTypeCategory === 'all'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                    }`}>
                      {fileTypeCategories.reduce((total, cat) => total + cat.formats.reduce((sum, format) => sum + format.extensions.length, 0), 0)}
                    </span>
                  </button>
                  
                  {fileTypeCategories.map((category) => {
                    const IconComponent = category.id === '1' ? FileText : 
                                        category.id === '2' ? Image : 
                                        category.id === '3' ? FileText : 
                                        category.id === '4' ? Archive : 
                                        category.id === '5' ? Code : FileText;
                    return (
                      <div key={category.id}>
                        <button
                          onClick={() => {
                            setSelectedFileTypeCategory(category.id);
                            setSelectedFileFormat('');
                          }}
                          className={`w-full flex items-center justify-between p-4 rounded-lg text-left transition-all duration-200 group ${
                            selectedFileTypeCategory === category.id
                              ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-md ring-1 ring-blue-100'
                              : 'hover:bg-gray-50 hover:shadow-sm text-gray-700 border border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          <div className="flex items-center space-x-3 min-w-0 flex-1">
                            <IconComponent size={18} className={`flex-shrink-0 transition-colors ${
                              selectedFileTypeCategory === category.id ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-600'
                            }`} />
                            <span className="font-semibold truncate">{category.name}</span>
                          </div>
                          <span className={`text-sm px-3 py-1 rounded-full flex-shrink-0 ml-2 font-medium text-right ${
                            selectedFileTypeCategory === category.id
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                          }`}>
                            {category.formats.reduce((sum, format) => sum + format.extensions.length, 0)}
                          </span>
                        </button>
                        
                        {/* 子类别展示 */}
                        {selectedFileTypeCategory === category.id && (
                          <div className="ml-8 mt-3 space-y-2">
                            {category.formats.map((format) => (
                              <button
                                key={format.id}
                                onClick={() => setSelectedFileFormat(format.id)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 group ${
                                  selectedFileFormat === format.id
                                    ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm ring-1 ring-blue-50'
                                    : 'hover:bg-gray-50 text-gray-600 border border-gray-100 hover:border-gray-200 hover:shadow-sm'
                                }`}
                              >
                                <div className="flex items-center space-x-3">
                                  <div className={`w-2 h-2 rounded-full transition-colors ${
                                    selectedFileFormat === format.id ? 'bg-blue-500' : 'bg-gray-400 group-hover:bg-gray-500'
                                  }`}></div>
                                  <span className="text-sm font-medium truncate">{format.name}</span>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ml-2 font-medium text-right ${
                                  selectedFileFormat === format.id
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                                }`}>
                                  {format.extensions.length}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            
            {/* 右侧文件后缀列表 */}
            <div className="flex-1 flex flex-col bg-white">
              <div className="p-6 border-b border-gray-200 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">
                      {selectedFileTypeCategory === 'all' ? '全部文件类型' : 
                       selectedFileFormat ? 
                         fileTypeCategories.find(cat => cat.id === selectedFileTypeCategory)?.formats.find(f => f.id === selectedFileFormat)?.name :
                         fileTypeCategories.find(cat => cat.id === selectedFileTypeCategory)?.name || '文件后缀'
                      }
                    </h4>
                    <p className="text-sm text-gray-600">
                      共 {getCurrentFileExtensions().length} 个文件后缀，当前显示第 {currentPage} 页
                    </p>
                  </div>
                  <button 
                    onClick={() => setShowAddFileTypeModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors"
                  >
                    <Plus size={16} />
                    <span>添加文件类型</span>
                  </button>
                </div>
                
                {/* 搜索框 */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="搜索文件后缀..."
                    value={fileExtensionSearchTerm}
                    onChange={(e) => setFileExtensionSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              {/* 文件后缀表格 */}
              <div className="flex-1 p-6 overflow-y-auto">
                {getCurrentFileExtensions().length > 0 ? (
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                              后缀
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[140px]">
                              是否支持内容识别
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">
                              创建类型
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[140px]">
                              剪贴板复制管控
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[140px]">
                              剪贴板粘贴管控
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">
                              操作
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {getPaginatedFileExtensions().map((extension) => (
                            <tr key={extension.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0">
                                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                      <FileText size={16} className="text-blue-600" />
                                    </div>
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{extension.extension}</div>
                                    <div className="text-sm text-gray-500">{extension.description}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  extension.contentRecognition 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {extension.contentRecognition ? '支持' : '不支持'}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  extension.createType === '内置' 
                                    ? 'bg-blue-100 text-blue-800' 
                                    : 'bg-green-100 text-green-800'
                                }`}>
                                  {extension.createType}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  extension.clipboardCopy 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {extension.clipboardCopy ? '支持' : '不支持'}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                  extension.clipboardPaste 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {extension.clipboardPaste ? '支持' : '不支持'}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <div className="flex items-center space-x-3">
                                  <button 
                                    onClick={() => handleEditFileType(extension)}
                                    className={`p-1 rounded transition-colors ${
                                      extension.createType === '内置' 
                                        ? 'text-gray-400 cursor-not-allowed' 
                                        : 'text-blue-600 hover:text-blue-900 hover:bg-blue-50'
                                    }`}
                                    disabled={extension.createType === '内置'}
                                    title={extension.createType === '内置' ? '内置类型不可编辑' : '编辑'}
                                  >
                                    <Edit size={16} />
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteFileType(extension)}
                                    className={`p-1 rounded transition-colors ${
                                      extension.createType === '内置' 
                                        ? 'text-gray-400 cursor-not-allowed' 
                                        : 'text-red-600 hover:text-red-900 hover:bg-red-50'
                                    }`}
                                    disabled={extension.createType === '内置'}
                                    title={extension.createType === '内置' ? '内置类型不可删除' : '删除'}
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    
                    {/* 分页控制器 */}
                    {getCurrentFileExtensions().length > 0 && (
                      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-700">
                            显示第 {Math.min((currentPage - 1) * itemsPerPage + 1, getCurrentFileExtensions().length)} - {Math.min(currentPage * itemsPerPage, getCurrentFileExtensions().length)} 条，共 {getCurrentFileExtensions().length} 条记录
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            {/* 上一页按钮 */}
                            <button
                              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                              disabled={currentPage === 1}
                              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                currentPage === 1
                                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              上一页
                            </button>
                            
                            {/* 页码显示 */}
                            <div className="flex items-center space-x-1">
                              {Array.from({ length: getTotalPages() }, (_, i) => i + 1)
                                .filter(page => {
                                  // 显示当前页前后2页
                                  return Math.abs(page - currentPage) <= 2 || page === 1 || page === getTotalPages();
                                })
                                .map((page, index, array) => {
                                  // 添加省略号
                                  const showEllipsis = index > 0 && page - array[index - 1] > 1;
                                  return (
                                    <React.Fragment key={page}>
                                      {showEllipsis && (
                                        <span className="px-2 py-1 text-gray-500">...</span>
                                      )}
                                      <button
                                        onClick={() => setCurrentPage(page)}
                                        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                          currentPage === page
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                        }`}
                                      >
                                        {page}
                                      </button>
                                    </React.Fragment>
                                  );
                                })}
                            </div>
                            
                            {/* 下一页按钮 */}
                            <button
                              onClick={() => setCurrentPage(prev => Math.min(prev + 1, getTotalPages()))}
                              disabled={currentPage === getTotalPages()}
                              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                currentPage === getTotalPages()
                                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              下一页
                            </button>
                            
                            {/* 跳转到指定页面 */}
                            <div className="flex items-center space-x-2 ml-4">
                              <span className="text-sm text-gray-700">跳转到</span>
                              <input
                                type="number"
                                min="1"
                                max={getTotalPages()}
                                value={currentPage}
                                onChange={(e) => {
                                  const page = parseInt(e.target.value);
                                  if (page >= 1 && page <= getTotalPages()) {
                                    setCurrentPage(page);
                                  }
                                }}
                                className="w-16 px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                              <span className="text-sm text-gray-700">页</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">暂无文件后缀</h3>
                    <p className="text-gray-500 mb-4">选择左侧文件类型查看对应的文件后缀</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 添加文件类型弹窗 */}
        {showAddFileTypeModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingFileType ? '编辑文件类型' : '添加文件类型'}
                </h3>
                <button 
                  onClick={() => {
                    setShowAddFileTypeModal(false);
                    setEditingFileType(null);
                    setNewFileType({ category: '', subType: '', extension: '' });
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">类型</label>
                  <select
                    value={newFileType.category}
                    onChange={(e) => setNewFileType(prev => ({ ...prev, category: e.target.value, subType: '' }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">请选择类型</option>
                    {fileTypeCategories.map(category => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">子类型</label>
                  <select
                    value={newFileType.subType}
                    onChange={(e) => setNewFileType(prev => ({ ...prev, subType: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={!newFileType.category}
                  >
                    <option value="">请选择子类型</option>
                    {newFileType.category && fileTypeCategories
                      .find(cat => cat.id === newFileType.category)?.formats
                      .map(format => (
                        <option key={format.id} value={format.id}>{format.name}</option>
                      ))
                    }
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">后缀名</label>
                  <input
                    type="text"
                    value={newFileType.extension}
                    onChange={(e) => setNewFileType(prev => ({ ...prev, extension: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入后缀名，如：.pdf"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddFileTypeModal(false);
                    setEditingFileType(null);
                    setNewFileType({ category: '', subType: '', extension: '' });
                  }}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  onClick={handleAddFileType}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingFileType ? '更新' : '添加'}
                </button>
              </div>
            </div>
          </div>
      )}
      
      {/* 删除确认弹窗 */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">确认删除</h3>
              <button 
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeletingFileType(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-700">
                确定要删除文件后缀 <span className="font-semibold text-red-600">{deletingFileType?.extension}</span> 吗？
              </p>
              <p className="text-sm text-gray-500 mt-2">
                删除后将无法恢复，请谨慎操作。
              </p>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeletingFileType(null);
                }}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                取消
              </button>
              <button
                onClick={confirmDeleteFileType}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 关键词编辑模态框 */}
      {showKeywordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingKeyword ? '编辑关键词' : '添加关键词'}
              </h3>
              <button 
                onClick={() => {
                  setShowKeywordModal(false);
                  setEditingKeyword(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  关键词内容
                </label>
                <input
                  type="text"
                  defaultValue={editingKeyword?.content || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="请输入关键词内容"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  描述
                </label>
                <textarea
                  defaultValue={editingKeyword?.description || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="请输入关键词描述"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  敏感级别
                </label>
                <select 
                  defaultValue={editingKeyword?.sensitiveLevel || 'secret'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="top_secret">绝密</option>
                  <option value="secret">机密</option>
                  <option value="confidential">秘密</option>
                  <option value="internal">内部</option>
                  <option value="public">公开</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  匹配方式
                </label>
                <select 
                  defaultValue={editingKeyword?.matchType || 'exact'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="exact">精确匹配</option>
                  <option value="fuzzy">模糊匹配</option>
                  <option value="prefix">前缀匹配</option>
                  <option value="suffix">后缀匹配</option>
                </select>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowKeywordModal(false);
                    setEditingKeyword(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingKeyword ? '更新' : '添加'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* 字典编辑模态框 */}
      {showDictionaryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingDictionary ? '编辑字典' : '添加字典'}
              </h3>
              <button 
                onClick={() => {
                  setShowDictionaryModal(false);
                  setEditingDictionary(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  字典名称
                </label>
                <input
                  type="text"
                  defaultValue={editingDictionary?.name || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="请输入字典名称"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  描述
                </label>
                <textarea
                  defaultValue={editingDictionary?.description || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="请输入字典描述"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  字典文件
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-600">点击上传或拖拽文件到此处</p>
                  <p className="text-xs text-gray-500 mt-1">支持 .txt, .csv 格式</p>
                  <input type="file" className="hidden" accept=".txt,.csv" />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowDictionaryModal(false);
                    setEditingDictionary(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingDictionary ? '更新' : '添加'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* 正则表达式编辑模态框 */}
      {showRegexModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingRegex ? '编辑正则表达式' : '添加正则表达式'}
              </h3>
              <button 
                onClick={() => {
                  setShowRegexModal(false);
                  setEditingRegex(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  规则名称
                </label>
                <input
                  type="text"
                  defaultValue={editingRegex?.name || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="请输入规则名称"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  描述
                </label>
                <textarea
                  defaultValue={editingRegex?.description || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                  placeholder="请输入规则描述"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  正则表达式
                </label>
                <input
                  type="text"
                  defaultValue={editingRegex?.pattern || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                  placeholder="请输入正则表达式，如：\\d{4}-\\d{2}-\\d{2}"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  匹配示例
                </label>
                <input
                  type="text"
                  defaultValue={editingRegex?.example || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="请输入匹配示例，如：2024-01-01"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  敏感级别
                </label>
                <select 
                  defaultValue={editingRegex?.sensitiveLevel || 'secret'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="top_secret">绝密</option>
                  <option value="secret">机密</option>
                  <option value="confidential">秘密</option>
                  <option value="internal">内部</option>
                  <option value="public">公开</option>
                </select>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowRegexModal(false);
                    setEditingRegex(null);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingRegex ? '更新' : '添加'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

  const renderKeywordsTab = () => {
    // 敏感词分类数据
    const sensitiveCategories = [
      { id: 'all', name: '全部敏感词', icon: Database, count: sensitiveWords.length },
      { id: 'personal', name: '个人信息', icon: User, count: sensitiveWords.filter(w => w.category === 'personal').length },
      { id: 'financial', name: '金融信息', icon: CreditCard, count: sensitiveWords.filter(w => w.category === 'financial').length },
      { id: 'business', name: '商业机密', icon: Shield, count: sensitiveWords.filter(w => w.category === 'business').length },
      { id: 'technical', name: '技术资料', icon: Code, count: sensitiveWords.filter(w => w.category === 'technical').length },
      { id: 'internal', name: '内部信息', icon: Building, count: sensitiveWords.filter(w => w.category === 'internal').length }
    ];

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">敏感词配置</h3>
                <p className="text-sm text-gray-600 mt-1">管理企业敏感词库，支持多种词库类型和智能匹配</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                <Plus size={16} />
                <span>添加敏感词</span>
              </button>
            </div>
          </div>
          
          <div className="flex min-h-[600px] max-h-[800px] border border-gray-200 rounded-lg overflow-hidden">
            {/* 左侧分类列表 */}
            <div className="w-80 bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">敏感词分类</h3>
                    <p className="text-sm text-gray-600 mt-1">选择敏感词分类</p>
                  </div>
                  <button 
                    className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-sm border border-blue-200"
                    title="添加分类"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-3">
                  {sensitiveCategories.map((category) => {
                    const IconComponent = category.icon;
                    return (
                      <button
                        key={category.id}
                        onClick={() => setActiveKeywordTab(category.id)}
                        className={`w-full flex items-center justify-between p-4 rounded-lg text-left transition-all duration-200 group ${
                          activeKeywordTab === category.id
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-md ring-1 ring-blue-100'
                            : 'hover:bg-gray-50 hover:shadow-sm text-gray-700 border border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                          <div className={`flex-shrink-0 transition-colors ${
                            activeKeywordTab === category.id ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-600'
                          }`}>
                            <IconComponent size={16} />
                          </div>
                          <span className="font-semibold truncate">{category.name}</span>
                        </div>
                        <span className={`text-sm px-3 py-1 rounded-full flex-shrink-0 ml-2 font-medium text-right ${
                          activeKeywordTab === category.id
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                        }`}>
                          {category.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 右侧敏感词列表 */}
            <div className="flex-1 flex flex-col bg-white">
              <div className="p-6 border-b border-gray-200 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">
                      {sensitiveCategories.find(cat => cat.id === activeKeywordTab)?.name}
                    </h4>
                    <p className="text-sm text-gray-600">共 {filteredKeywords.length} 个敏感词</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2">
                      <Download size={16} />
                      <span>导出</span>
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2">
                      <Upload size={16} />
                      <span>导入</span>
                    </button>
                  </div>
                </div>
                
                {/* 搜索框 */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="搜索敏感词名称..."
                    value={keywordSearchTerm}
                    onChange={(e) => setKeywordSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              {/* 敏感词表格 */}
              <div className="flex-1 p-6 overflow-y-auto">
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          敏感词名称
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          词库类型
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          描述
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          最近修改时间
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          创建类型
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          操作
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredKeywords.map((word) => (
                        <tr key={word.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Search className="text-blue-600 mr-3" size={16} />
                              <div>
                                <div className="text-sm font-medium text-gray-900">{word.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              word.type === '字典' ? 'bg-blue-100 text-blue-800' :
                              word.type === '正则表达式' ? 'bg-purple-100 text-purple-800' :
                              word.type === '算法' ? 'bg-green-100 text-green-800' :
                              'bg-orange-100 text-orange-800'
                            }`}>
                              {word.type}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">{word.description}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {word.lastModified}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              word.createType === 'builtin' 
                                ? 'bg-blue-100 text-blue-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {word.createType === 'builtin' ? '内置' : '自定义'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button className="text-green-600 hover:text-green-900">
                                <Eye size={16} />
                              </button>
                              <button 
                                onClick={() => {
                                  setEditingKeyword(word);
                                  setShowKeywordModal(true);
                                }}
                                className={`text-blue-600 hover:text-blue-900 ${
                                  word.createType === 'builtin' ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                                disabled={word.createType === 'builtin'}
                              >
                                <Edit size={16} />
                              </button>
                              <button 
                                className={`text-red-600 hover:text-red-900 ${
                                  word.createType === 'builtin' ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                                disabled={word.createType === 'builtin'}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 获取筛选后的桌面应用数据
  const filteredDesktopApps = desktopApps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(appSearchTerm.toLowerCase());
    const matchesCategory = selectedAppCategory === 'all' || app.category === selectedAppCategory;
    return matchesSearch && matchesCategory;
  });

  // 获取应用分类图标
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case '聊天软件': return MessageSquare;
      case '云文档软件': return FileSpreadsheet;
      case '命令行软件': return Terminal;
      case '远程控制软件': return Wifi;
      case 'AI聊天软件': return Bot;
      default: return Monitor;
    }
  };

  const renderDesktopAppsTab = () => {
    const channelTabs = [
      { id: 'intranet', name: '内网地址', icon: <Wifi size={16} /> },
      { id: 'outbound', name: '外发通道', icon: <Upload size={16} /> }
    ];

    const renderIntranetTab = () => {
      const currentDomains = intranetDomains[selectedIntranetCategory] || [];
      const filteredDomains = currentDomains.filter(domain =>
        domain.domain.toLowerCase().includes(domainSearchTerm.toLowerCase())
      );
      
      return (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">内网地址配置</h3>
                  <p className="text-sm text-gray-600 mt-1">配置内网IP地址段和域名白名单，管理内网访问权限</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                  <Plus size={16} />
                  <span>添加域名</span>
                </button>
              </div>
            </div>
            
            <div className="flex min-h-[600px] max-h-[800px] border border-gray-200 rounded-lg overflow-hidden">
              {/* 左侧分类列表 */}
              <div className="w-80 bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">地址分类</h3>
                      <p className="text-sm text-gray-600 mt-1">选择内网地址分类</p>
                    </div>
                    <button 
                      className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-sm border border-blue-200"
                      title="添加分类"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6">
                  <div className="space-y-3">
                    {intranetCategories.map((category) => {
                      const IconComponent = category.icon;
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedIntranetCategory(category.id)}
                          className={`w-full flex items-center justify-between p-4 rounded-lg text-left transition-all duration-200 group ${
                            selectedIntranetCategory === category.id
                              ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-md ring-1 ring-blue-100'
                              : 'hover:bg-gray-50 hover:shadow-sm text-gray-700 border border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          <div className="flex items-center space-x-3 min-w-0 flex-1">
                            <div className={`flex-shrink-0 transition-colors ${
                              selectedIntranetCategory === category.id ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-600'
                            }`}>
                              <IconComponent size={16} />
                            </div>
                            <span className="font-semibold truncate">{category.name}</span>
                          </div>
                          <span className={`text-sm px-3 py-1 rounded-full flex-shrink-0 ml-2 font-medium text-right ${
                            selectedIntranetCategory === category.id
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                          }`}>
                            {category.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              
              {/* 右侧域名列表 */}
              <div className="flex-1 flex flex-col bg-white">
                <div className="p-6 border-b border-gray-200 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">
                        {intranetCategories.find(cat => cat.id === selectedIntranetCategory)?.name}
                      </h4>
                      <p className="text-sm text-gray-600">共 {filteredDomains.length} 个域名</p>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                      <Plus size={16} />
                      <span>添加域名</span>
                    </button>
                  </div>
                  
                  {/* 搜索框 */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="text"
                      placeholder="搜索域名..."
                      value={domainSearchTerm}
                      onChange={(e) => setDomainSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                {/* 域名列表 */}
                <div className="flex-1 p-6 overflow-y-auto">
                  {filteredDomains.length > 0 ? (
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[300px]">
                                域名
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">
                                操作
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {filteredDomains.map((domain) => (
                              <tr key={domain.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <Globe size={16} className="text-blue-600" />
                                      </div>
                                    </div>
                                    <div className="ml-4 min-w-0 flex-1">
                                      <div className="text-sm font-medium text-gray-900 truncate">{domain.domain}</div>
                                      <div className="text-sm text-gray-500">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                          domain.createType === '内置' 
                                            ? 'bg-blue-100 text-blue-800' 
                                            : 'bg-green-100 text-green-800'
                                        }`}>
                                          {domain.createType}
                                        </span>
                                        <span className="ml-2">创建时间: {domain.createTime}</span>
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <div className="flex items-center space-x-3">
                                    <button 
                                      className={`p-1 rounded transition-colors ${
                                        domain.createType === '内置' 
                                          ? 'text-gray-400 cursor-not-allowed' 
                                          : 'text-blue-600 hover:text-blue-900 hover:bg-blue-50'
                                      }`}
                                      disabled={domain.createType === '内置'}
                                      title={domain.createType === '内置' ? '内置域名不可编辑' : '编辑域名'}
                                    >
                                      <Edit size={16} />
                                    </button>
                                    <button 
                                      className={`p-1 rounded transition-colors ${
                                        domain.createType === '内置' 
                                          ? 'text-gray-400 cursor-not-allowed' 
                                          : 'text-red-600 hover:text-red-900 hover:bg-red-50'
                                      }`}
                                      disabled={domain.createType === '内置'}
                                      title={domain.createType === '内置' ? '内置域名不可删除' : '删除域名'}
                                    >
                                      <Trash2 size={16} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <Wifi className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {domainSearchTerm ? '未找到匹配的域名' : '暂无域名配置'}
                      </h3>
                      <p className="text-gray-500 mb-6">
                        {domainSearchTerm ? '请尝试其他搜索关键词' : '添加您的第一个域名配置'}
                      </p>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        添加域名
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    };

    const renderOutboundTab = () => {
      const currentApps = outboundApps[selectedOutboundCategory] || [];
      
      return (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">外发通道配置</h3>
                  <p className="text-sm text-gray-600 mt-1">管理各类外发通道的数据防护策略，配置文件审计、阻断和通道控制功能</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                  <Plus size={16} />
                  <span>添加应用</span>
                </button>
              </div>
            </div>
            
            <div className="flex min-h-[600px] max-h-[800px] border border-gray-200 rounded-lg overflow-hidden">
              {/* 左侧分类列表 */}
              <div className="w-80 border-r border-gray-200 bg-white flex-shrink-0">
                <div className="p-6 h-full overflow-y-auto">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">应用分类</h4>
                      <p className="text-sm text-gray-600 mt-1">选择应用分类</p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 shadow-sm border border-blue-200">
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {outboundCategories.map((category) => {
                      const IconComponent = category.icon;
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedOutboundCategory(category.id)}
                          className={`w-full flex items-center justify-between p-4 rounded-lg text-left transition-all duration-200 group ${
                            selectedOutboundCategory === category.id
                              ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-md ring-1 ring-blue-100'
                              : 'hover:bg-gray-50 hover:shadow-sm text-gray-700 border border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          <div className="flex items-center space-x-3 min-w-0 flex-1">
                            <IconComponent size={18} className={`flex-shrink-0 transition-colors ${
                              selectedOutboundCategory === category.id ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-600'
                            }`} />
                            <span className="font-semibold truncate">{category.name}</span>
                          </div>
                          <span className={`text-sm px-3 py-1 rounded-full flex-shrink-0 ml-2 font-medium text-right ${
                            selectedOutboundCategory === category.id
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                          }`}>
                            {category.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              
              {/* 右侧应用列表 */}
              <div className="flex-1 flex flex-col bg-white">
                <div className="p-6 border-b border-gray-200 bg-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">{selectedOutboundCategory}</h4>
                      <p className="text-sm text-gray-600">共 {currentApps.length} 个应用</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                        <input
                          type="text"
                          placeholder="搜索应用..."
                          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={appSearchTerm}
                          onChange={(e) => setAppSearchTerm(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 p-6 overflow-y-auto">
                
                  {currentApps.length > 0 ? (
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                                应用名称
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[140px]">
                                Win系统支持
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[140px]">
                                Mac系统支持
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                                应用版本
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[80px]">
                                操作
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[100px]">
                                创建类型
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {currentApps.map((app) => (
                              <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-gray-900">{app.name}</div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                        app.winSupport.fileAudit ? 'bg-green-500' : 'bg-gray-300'
                                      }`}></div>
                                      <span className="text-xs text-gray-600">文件内容审计</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                        app.winSupport.fileBlock ? 'bg-green-500' : 'bg-gray-300'
                                      }`}></div>
                                      <span className="text-xs text-gray-600">文件阻断</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                        app.winSupport.channelBlock ? 'bg-green-500' : 'bg-gray-300'
                                      }`}></div>
                                      <span className="text-xs text-gray-600">通道阻断</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                        app.macSupport.fileAudit ? 'bg-green-500' : 'bg-gray-300'
                                      }`}></div>
                                      <span className="text-xs text-gray-600">文件内容审计</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                        app.macSupport.fileBlock ? 'bg-green-500' : 'bg-gray-300'
                                      }`}></div>
                                      <span className="text-xs text-gray-600">文件阻断</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                        app.macSupport.channelBlock ? 'bg-green-500' : 'bg-gray-300'
                                      }`}></div>
                                      <span className="text-xs text-gray-600">通道阻断</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex flex-wrap gap-1">
                                    {app.versions.map((version) => (
                                      <span key={version} className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                                        {version}
                                      </span>
                                    ))}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <div className="flex items-center space-x-3">
                                    <button 
                                      className={`p-1 rounded transition-colors ${
                                        app.createType === '内置' 
                                          ? 'text-gray-400 cursor-not-allowed' 
                                          : 'text-blue-600 hover:text-blue-900 hover:bg-blue-50'
                                      }`}
                                      disabled={app.createType === '内置'}
                                      title={app.createType === '内置' ? '内置应用不可编辑' : '编辑应用'}
                                    >
                                      <Edit size={16} />
                                    </button>
                                    <button 
                                      className={`p-1 rounded transition-colors ${
                                        app.createType === '内置' 
                                          ? 'text-gray-400 cursor-not-allowed' 
                                          : 'text-red-600 hover:text-red-900 hover:bg-red-50'
                                      }`}
                                      disabled={app.createType === '内置'}
                                      title={app.createType === '内置' ? '内置应用不可删除' : '删除应用'}
                                    >
                                      <Trash2 size={16} />
                                    </button>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                    app.createType === '内置' 
                                      ? 'bg-blue-100 text-blue-800' 
                                      : 'bg-green-100 text-green-800'
                                  }`}>
                                    {app.createType}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <Monitor className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">暂无应用数据</h3>
                      <p className="text-gray-500 mb-6">该分类下暂无应用配置</p>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        添加应用
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    };

    return (
      <div className="space-y-6">
        {/* 子Tab导航 */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-6">
            <nav className="flex space-x-8">
              {channelTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveChannelTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeChannelTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* 子Tab内容 */}
        {activeChannelTab === 'intranet' && renderIntranetTab()}
        {activeChannelTab === 'outbound' && renderOutboundTab()}
      </div>
    );
  };



  const renderClassificationTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">数据分类分级体系</h3>
              <p className="text-sm text-gray-600 mt-1">建立企业数据分类分级标准，实现数据的精细化管理和保护</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2">
              <Plus size={16} />
              <span>新建分级</span>
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {classificationLevels.map((level, index) => (
              <div key={level.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: level.color }}
                      ></div>
                      <span className="text-lg font-medium text-gray-900">{level.name}</span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm">
                        级别 {level.level}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {level.description}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-sm text-gray-500">
                      <span className="font-medium text-gray-900">{level.ruleCount}</span> 个规则
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">自动分类：</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={level.autoClassify} 
                          onChange={() => {}} 
                          className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Edit size={16} />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <Settings size={16} />
                      </button>
                    </div>
                  </div>
                </div>
                
                {index < classificationLevels.length - 1 && (
                  <div className="mt-4 flex justify-center">
                    <div className="w-px h-4 bg-gray-300"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* 合规映射 */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">合规标准映射</h4>
            <div className="flex flex-wrap gap-2">
              {['GDPR', 'SOX', 'HIPAA', '等保2.0', '网安法'].map((standard) => (
                <span key={standard} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  {standard}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页头 */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">敏感数据规则配置</h1>
              <p className="mt-2 text-sm text-gray-600">
                配置和管理企业敏感数据识别规则，支持多种数据类型检测、自定义敏感词库、智能分类分级，确保数据安全合规。通过灵活的规则组合，实现精准的敏感数据识别和防护。
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Tab导航 */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="p-6">
        {activeTab === 'rules' && renderRulesTab()}
        {activeTab === 'filetypes' && renderFileTypesTab()}
        {activeTab === 'keywords' && renderKeywordsTab()}
        {activeTab === 'classification' && renderClassificationTab()}
        {activeTab === 'desktopapps' && renderDesktopAppsTab()}
      </div>
    </div>
  );
};

export default RuleConfiguration;