// 模拟API延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// 模拟API响应
interface ApiResponse<T> {
  code: number
  message: string
  data: T
  success: boolean
}

// 用户相关API
export const userApi = {
  // 获取用户信息
  getUserInfo: async (): Promise<ApiResponse<any>> => {
    await delay(500)
    return {
      code: 200,
      message: '获取成功',
      success: true,
      data: {
        id: '1',
        name: '张三',
        email: 'zhangsan@company.com',
        role: '安全管理员',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20avatar%20portrait%20of%20asian%20male%20security%20administrator&image_size=square',
        permissions: ['read', 'write', 'admin']
      }
    }
  },
  
  // 用户登录
  login: async (credentials: { username: string; password: string }): Promise<ApiResponse<any>> => {
    await delay(1000)
    return {
      code: 200,
      message: '登录成功',
      success: true,
      data: {
        token: 'mock-jwt-token',
        user: {
          id: '1',
          name: '张三',
          email: 'zhangsan@company.com',
          role: '安全管理员'
        }
      }
    }
  }
}

// 系统统计API
export const statsApi = {
  // 获取系统概览统计
  getSystemStats: async (): Promise<ApiResponse<any>> => {
    await delay(800)
    return {
      code: 200,
      message: '获取成功',
      success: true,
      data: {
        totalEvents: 1247,
        riskEvents: 89,
        blockedEvents: 156,
        systemHealth: 98.5,
        todayEvents: 234,
        weeklyTrend: [120, 145, 167, 189, 201, 234, 256]
      }
    }
  },
  
  // 获取性能指标
  getPerformanceMetrics: async (): Promise<ApiResponse<any>> => {
    await delay(600)
    return {
      code: 200,
      message: '获取成功',
      success: true,
      data: {
        accuracy: 96.8,
        responseTime: 2.5,
        falsePositiveRate: 3.2,
        availability: 99.5,
        throughput: 1200,
        resourceUsage: 78
      }
    }
  }
}

// 事件相关API
export const eventApi = {
  // 获取安全事件列表
  getSecurityEvents: async (params: any): Promise<ApiResponse<any>> => {
    await delay(700)
    return {
      code: 200,
      message: '获取成功',
      success: true,
      data: {
        list: [
          {
            id: '1',
            type: '敏感数据泄露',
            level: 'high',
            source: '财务部门',
            target: 'email',
            time: '2024-01-20 14:30:25',
            status: 'blocked',
            description: '检测到身份证号码通过邮件外发'
          },
          {
            id: '2',
            type: '异常文件访问',
            level: 'medium',
            source: '研发部门',
            target: 'file_share',
            time: '2024-01-20 13:45:12',
            status: 'monitoring',
            description: '非工作时间访问核心代码文件'
          },
          {
            id: '3',
            type: '大量数据下载',
            level: 'high',
            source: '销售部门',
            target: 'database',
            time: '2024-01-20 12:15:33',
            status: 'investigating',
            description: '单次下载客户数据超过阈值'
          }
        ],
        total: 156,
        pageSize: 10,
        current: 1
      }
    }
  },
  
  // 获取事件详情
  getEventDetail: async (id: string): Promise<ApiResponse<any>> => {
    await delay(400)
    return {
      code: 200,
      message: '获取成功',
      success: true,
      data: {
        id,
        type: '敏感数据泄露',
        level: 'high',
        source: '财务部门',
        target: 'email',
        time: '2024-01-20 14:30:25',
        status: 'blocked',
        description: '检测到身份证号码通过邮件外发',
        details: {
          user: '李四',
          department: '财务部',
          action: '邮件发送',
          recipient: 'external@example.com',
          dataType: '身份证号码',
          dataCount: 15,
          riskScore: 85
        },
        timeline: [
          { time: '14:30:25', action: '触发检测规则', status: 'detected' },
          { time: '14:30:26', action: '风险评估完成', status: 'assessed' },
          { time: '14:30:27', action: '自动阻断执行', status: 'blocked' },
          { time: '14:30:30', action: '通知安全管理员', status: 'notified' }
        ]
      }
    }
  }
}

// 配置相关API
export const configApi = {
  // 获取检测规则列表
  getDetectionRules: async (): Promise<ApiResponse<any>> => {
    await delay(600)
    return {
      code: 200,
      message: '获取成功',
      success: true,
      data: {
        list: [
          {
            id: '1',
            name: '身份证号码检测',
            type: 'regex',
            pattern: '\\d{17}[\\dXx]',
            enabled: true,
            accuracy: 98.5,
            lastUpdate: '2024-01-15'
          },
          {
            id: '2',
            name: '银行卡号检测',
            type: 'regex',
            pattern: '\\d{16,19}',
            enabled: true,
            accuracy: 96.2,
            lastUpdate: '2024-01-12'
          },
          {
            id: '3',
            name: '手机号码检测',
            type: 'regex',
            pattern: '1[3-9]\\d{9}',
            enabled: false,
            accuracy: 94.8,
            lastUpdate: '2024-01-10'
          }
        ],
        total: 25
      }
    }
  },
  
  // 获取策略配置
  getPolicyConfig: async (): Promise<ApiResponse<any>> => {
    await delay(500)
    return {
      code: 200,
      message: '获取成功',
      success: true,
      data: {
        dataProtection: {
          enabled: true,
          level: 'strict',
          autoBlock: true,
          notifyAdmin: true
        },
        accessControl: {
          enabled: true,
          workingHours: '09:00-18:00',
          allowedIPs: ['192.168.1.0/24'],
          restrictedDepartments: ['财务部', '人事部']
        },
        compliance: {
          gdpr: true,
          pipl: true,
          sox: false,
          customRules: 5
        }
      }
    }
  }
}

// 优化建议API
export const optimizationApi = {
  // 获取优化建议
  getOptimizationSuggestions: async (): Promise<ApiResponse<any>> => {
    await delay(900)
    return {
      code: 200,
      message: '获取成功',
      success: true,
      data: {
        suggestions: [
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
          }
        ],
        metrics: {
          accuracy: 96.8,
          responseTime: 2.5,
          falsePositiveRate: 3.2,
          availability: 99.5
        },
        bestPractices: [
          {
            id: '1',
            title: '数据分类分级管理',
            category: '数据治理',
            description: '建立完善的数据分类分级体系，根据数据敏感度制定不同的保护策略',
            benefits: ['提高保护精准度', '降低误报率', '优化资源配置'],
            implementation: '制定数据分类标准，配置相应的检测规则和保护策略',
            difficulty: 'medium',
            adopted: true
          }
        ]
      }
    }
  }
}

// 导出所有API
export default {
  userApi,
  statsApi,
  eventApi,
  configApi,
  optimizationApi
}