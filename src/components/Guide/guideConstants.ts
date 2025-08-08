import { GuideStep } from './Guide';

// DLP全链路引导步骤
export const dlpGuideSteps: GuideStep[] = [
  {
    id: 'rule-config',
    title: '第一步：敏感数据对象配置',
    content: '定义数据保护范围，配置网址、文件类型、文件来源、桌面应用等敏感数据对象，建立数据分类基础。',
    target: '[data-guide="rule-config"]',
    position: 'bottom'
  },
  {
    id: 'rule-config-2',
    title: '第二步：敏感数据规则配置',
    content: '基于数据对象建立识别规则，配置关键词、正则表达式和机器学习模型，实现精准数据识别。',
    target: '[data-guide="rule-config"]',
    position: 'bottom'
  },
  {
    id: 'file-control',
    title: '第三步：管控策略配置',
    content: '制定数据流转管控策略，设置文件传输、通道访问和行为监控规则，构建防护屏障。',
    target: '[data-guide="file-control"]',
    position: 'bottom'
  },
  {
    id: 'event-analysis',
    title: '第四步：事件分析',
    content: '监控策略执行效果，分析安全事件趋势和违规行为模式，优化防护策略。',
    target: '[data-guide="event-analysis"]',
    position: 'bottom'
  },
  {
    id: 'risk-insight',
    title: '第五步：风险洞察',
    content: '深度分析用户行为和数据流向，识别高风险人员和异常模式，实现主动风险预防。',
    target: '[data-guide="risk-insight"]',
    position: 'bottom'
  }
];

// DLP全链路引导步骤
export const guideSteps = {
  dlpComplete: [
    {
      id: 'welcome',
      title: '欢迎使用DLP智能平台',
      content: '我将引导您完成DLP数据防泄漏系统的完整配置流程，确保您的数据安全防护体系建设完善。',
      target: '[data-guide="welcome"]',
      position: 'bottom' as const
    },
    {
      id: 'rule-config',
      title: '第一步：敏感数据对象配置',
      content: '建立数据保护基础，配置网址、文件类型、文件来源、桌面应用等敏感数据对象，明确防护范围。',
      target: '[data-guide="rule-config"]',
      position: 'right' as const
    },
    {
      id: 'rule-config-2',
      title: '第二步：敏感数据规则配置',
      content: '构建智能识别体系，配置关键词、正则表达式和机器学习规则，实现敏感数据精准识别。',
      target: '[data-guide="rule-config"]',
      position: 'right' as const
    },
    {
      id: 'file-control',
      title: '第三步：管控策略配置',
      content: '制定全面防护策略，设置文件传输、通道访问和行为监控规则，构建多层次安全防线。',
      target: '[data-guide="file-control"]',
      position: 'right' as const
    },
    {
      id: 'event-analysis',
      title: '第四步：事件分析',
      content: '实时监控安全态势，分析违规事件和数据流向，持续优化防护效果。',
      target: '[data-guide="event-analysis"]',
      position: 'right' as const
    },
    {
      id: 'risk-insight',
      title: '第五步：风险洞察',
      content: '深度挖掘安全风险，识别高危用户和异常行为模式，实现主动风险预防和精准治理。',
      target: '[data-guide="risk-insight"]',
      position: 'right' as const
    }
  ],
  quickStart: [
    {
      id: 'navigation',
      title: '导航菜单',
      content: '使用左侧导航菜单可以快速访问不同的功能模块，每个模块都有详细的功能说明。',
      target: '[data-guide="navigation"]',
      position: 'right' as const
    },
    {
      id: 'dlp-overview',
      title: 'DLP概览',
      content: '查看数据防泄漏系统的整体运行状况和关键指标。',
      target: '[data-guide="dlp-overview"]',
      position: 'right' as const
    }
  ]
};