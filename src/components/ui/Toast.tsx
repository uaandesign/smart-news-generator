import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/utils'
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react'

type ToastType = 'success' | 'error' | 'warning' | 'info'
type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'

interface Toast {
  id: string
  type: ToastType
  title?: string
  message: string
  duration?: number
  closable?: boolean
  action?: {
    label: string
    onClick: () => void
  }
}

interface ToastContextValue {
  toasts: Toast[]
  addToast: (toast: Omit<Toast, 'id'>) => string
  removeToast: (id: string) => void
  clearToasts: () => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

interface ToastProviderProps {
  children: React.ReactNode
  position?: ToastPosition
  maxToasts?: number
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ 
  children, 
  position = 'top-right',
  maxToasts = 5
}) => {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newToast: Toast = {
      id,
      duration: 4000,
      closable: true,
      ...toast
    }

    setToasts(prev => {
      const updated = [newToast, ...prev]
      return updated.slice(0, maxToasts)
    })

    // 自动移除
    if (newToast.duration && newToast.duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, newToast.duration)
    }

    return id
  }, [maxToasts])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const clearToasts = useCallback(() => {
    setToasts([])
  }, [])

  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-center': 'top-4 left-1/2 transform -translate-x-1/2',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-center': 'bottom-4 left-1/2 transform -translate-x-1/2',
    'bottom-right': 'bottom-4 right-4'
  }

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, clearToasts }}>
      {children}
      {createPortal(
        <div 
          className={cn(
            'fixed z-toast pointer-events-none',
            positionClasses[position]
          )}
        >
          <div className="flex flex-col gap-2">
            {toasts.map((toast) => (
              <ToastItem
                key={toast.id}
                toast={toast}
                onClose={() => removeToast(toast.id)}
              />
            ))}
          </div>
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  )
}

interface ToastItemProps {
  toast: Toast
  onClose: () => void
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onClose }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    // 进入动画
    const timer = setTimeout(() => setIsVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsLeaving(true)
    setTimeout(onClose, 200) // 等待退出动画完成
  }

  const typeConfig = {
    success: {
      icon: CheckCircle,
      className: 'bg-success-50 border-success-200 text-success-800'
    },
    error: {
      icon: AlertCircle,
      className: 'bg-error-50 border-error-200 text-error-800'
    },
    warning: {
      icon: AlertTriangle,
      className: 'bg-warning-50 border-warning-200 text-warning-800'
    },
    info: {
      icon: Info,
      className: 'bg-primary-50 border-primary-200 text-primary-800'
    }
  }

  const config = typeConfig[toast.type]
  const Icon = config.icon

  return (
    <div
      className={cn(
        'pointer-events-auto w-80 rounded-lg border shadow-lg transition-all duration-200 ease-out',
        'transform',
        isVisible && !isLeaving && 'translate-x-0 opacity-100',
        !isVisible && 'translate-x-full opacity-0',
        isLeaving && 'translate-x-full opacity-0 scale-95',
        config.className
      )}
    >
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <Icon className="h-5 w-5" />
          </div>
          <div className="ml-3 flex-1">
            {toast.title && (
              <h4 className="text-sm font-medium mb-1">
                {toast.title}
              </h4>
            )}
            <p className="text-sm">
              {toast.message}
            </p>
            {toast.action && (
              <div className="mt-3">
                <button
                  onClick={toast.action.onClick}
                  className="text-sm font-medium underline hover:no-underline focus:outline-none"
                >
                  {toast.action.label}
                </button>
              </div>
            )}
          </div>
          {toast.closable && (
            <div className="ml-4 flex-shrink-0">
              <button
                onClick={handleClose}
                className="inline-flex rounded-md p-1.5 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-current"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// 便捷的 hook 方法
export const useToastActions = () => {
  const { addToast } = useToast()

  const success = useCallback((message: string, options?: Partial<Omit<Toast, 'id' | 'type' | 'message'>>) => {
    return addToast({ type: 'success', message, ...options })
  }, [addToast])

  const error = useCallback((message: string, options?: Partial<Omit<Toast, 'id' | 'type' | 'message'>>) => {
    return addToast({ type: 'error', message, ...options })
  }, [addToast])

  const warning = useCallback((message: string, options?: Partial<Omit<Toast, 'id' | 'type' | 'message'>>) => {
    return addToast({ type: 'warning', message, ...options })
  }, [addToast])

  const info = useCallback((message: string, options?: Partial<Omit<Toast, 'id' | 'type' | 'message'>>) => {
    return addToast({ type: 'info', message, ...options })
  }, [addToast])

  return { success, error, warning, info }
}

// 全局 toast 实例（可选）
let globalToastContext: ToastContextValue | null = null

export const setGlobalToastContext = (context: ToastContextValue) => {
  globalToastContext = context
}

export const toast = {
  success: (message: string, options?: Partial<Omit<Toast, 'id' | 'type' | 'message'>>) => {
    if (!globalToastContext) {
      console.warn('Toast context not found. Make sure to wrap your app with ToastProvider.')
      return ''
    }
    return globalToastContext.addToast({ type: 'success', message, ...options })
  },
  error: (message: string, options?: Partial<Omit<Toast, 'id' | 'type' | 'message'>>) => {
    if (!globalToastContext) {
      console.warn('Toast context not found. Make sure to wrap your app with ToastProvider.')
      return ''
    }
    return globalToastContext.addToast({ type: 'error', message, ...options })
  },
  warning: (message: string, options?: Partial<Omit<Toast, 'id' | 'type' | 'message'>>) => {
    if (!globalToastContext) {
      console.warn('Toast context not found. Make sure to wrap your app with ToastProvider.')
      return ''
    }
    return globalToastContext.addToast({ type: 'warning', message, ...options })
  },
  info: (message: string, options?: Partial<Omit<Toast, 'id' | 'type' | 'message'>>) => {
    if (!globalToastContext) {
      console.warn('Toast context not found. Make sure to wrap your app with ToastProvider.')
      return ''
    }
    return globalToastContext.addToast({ type: 'info', message, ...options })
  }
}

export type { Toast, ToastType, ToastPosition }