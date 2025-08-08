import { create } from 'zustand'

interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
}

interface SystemStats {
  totalEvents: number
  riskEvents: number
  blockedEvents: number
  systemHealth: number
}

interface AppState {
  // 用户信息
  user: User | null
  setUser: (user: User | null) => void
  
  // 系统统计
  systemStats: SystemStats
  setSystemStats: (stats: SystemStats) => void
  
  // 加载状态
  loading: boolean
  setLoading: (loading: boolean) => void
  
  // 侧边栏折叠状态
  collapsed: boolean
  setCollapsed: (collapsed: boolean) => void
  
  // 主题模式
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
}

export const useAppStore = create<AppState>((set) => ({
  // 初始用户信息
  user: {
    id: '1',
    name: '张三',
    email: 'zhangsan@company.com',
    role: '安全管理员',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20avatar%20portrait%20of%20asian%20male%20security%20administrator&image_size=square'
  },
  setUser: (user) => set({ user }),
  
  // 初始系统统计
  systemStats: {
    totalEvents: 1247,
    riskEvents: 89,
    blockedEvents: 156,
    systemHealth: 98.5
  },
  setSystemStats: (stats) => set({ systemStats: stats }),
  
  // 加载状态
  loading: false,
  setLoading: (loading) => set({ loading }),
  
  // 侧边栏状态
  collapsed: false,
  setCollapsed: (collapsed) => set({ collapsed }),
  
  // 主题模式
  theme: 'light',
  setTheme: (theme) => set({ theme })
}))

// 导出类型
export type { User, SystemStats, AppState }