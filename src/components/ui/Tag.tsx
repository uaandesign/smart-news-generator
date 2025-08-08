import React, { forwardRef } from 'react'
import { cn } from '../../lib/utils'
import { X } from 'lucide-react'

interface TagProps {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  closable?: boolean
  onClose?: () => void
  icon?: React.ReactNode
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ 
    variant = 'default',
    size = 'md',
    closable = false,
    onClose,
    icon,
    className,
    children,
    onClick,
    ...props
  }, ref) => {
    const baseStyles = `
      inline-flex items-center gap-1 font-medium rounded-full
      transition-all duration-200 ease-in-out
      border
    `

    const variants = {
      default: `
        bg-neutral-100 text-neutral-700 border-neutral-200
        hover:bg-neutral-200
      `,
      primary: `
        bg-primary-100 text-primary-700 border-primary-200
        hover:bg-primary-200
      `,
      success: `
        bg-success-50 text-success-600 border-success-200
        hover:bg-success-100
      `,
      warning: `
        bg-warning-50 text-warning-600 border-warning-200
        hover:bg-warning-100
      `,
      error: `
        bg-error-50 text-error-600 border-error-200
        hover:bg-error-100
      `,
      outline: `
        bg-transparent text-neutral-700 border-neutral-300
        hover:bg-neutral-50
      `
    }

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-sm',
      lg: 'px-3 py-1.5 text-sm'
    }

    const iconSizes = {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-4 h-4'
    }

    const closeBtnSizes = {
      sm: 'w-3 h-3',
      md: 'w-3.5 h-3.5',
      lg: 'w-4 h-4'
    }

    const handleClose = (e: React.MouseEvent) => {
      e.stopPropagation()
      onClose?.()
    }

    const isClickable = onClick || closable

    return (
      <span
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          isClickable && 'cursor-pointer',
          className
        )}
        ref={ref}
        onClick={onClick}
        {...props}
      >
        {icon && (
          <span className={cn('flex-shrink-0', iconSizes[size])}>
            {icon}
          </span>
        )}
        <span className="truncate">{children}</span>
        {closable && (
          <button
            type="button"
            onClick={handleClose}
            className={cn(
              'flex-shrink-0 rounded-full hover:bg-black/10 transition-colors',
              'focus:outline-none focus:ring-1 focus:ring-current',
              closeBtnSizes[size]
            )}
            aria-label="关闭标签"
          >
            <X className="w-full h-full" />
          </button>
        )}
      </span>
    )
  }
)

// 预设的状态标签
interface StatusTagProps {
  status: 'active' | 'inactive' | 'pending' | 'success' | 'error' | 'warning'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children?: React.ReactNode
}

const StatusTag = forwardRef<HTMLSpanElement, StatusTagProps>(
  ({ status, size = 'md', className, children }, ref) => {
    const statusConfig = {
      active: {
        variant: 'success' as const,
        icon: <div className="w-2 h-2 bg-current rounded-full" />,
        text: children || '活跃'
      },
      inactive: {
        variant: 'default' as const,
        icon: <div className="w-2 h-2 bg-current rounded-full" />,
        text: children || '非活跃'
      },
      pending: {
        variant: 'warning' as const,
        icon: <div className="w-2 h-2 bg-current rounded-full animate-pulse" />,
        text: children || '待处理'
      },
      success: {
        variant: 'success' as const,
        icon: (
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        ),
        text: children || '成功'
      },
      error: {
        variant: 'error' as const,
        icon: (
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ),
        text: children || '错误'
      },
      warning: {
        variant: 'warning' as const,
        icon: (
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        ),
        text: children || '警告'
      }
    }

    const config = statusConfig[status]

    return (
      <Tag
        variant={config.variant}
        size={size}
        icon={config.icon}
        className={className}
        ref={ref}
      >
        {config.text}
      </Tag>
    )
  }
)

// 风险等级标签
interface RiskTagProps {
  level: 'low' | 'medium' | 'high' | 'critical'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showIcon?: boolean
}

const RiskTag = forwardRef<HTMLSpanElement, RiskTagProps>(
  ({ level, size = 'md', className, showIcon = true }, ref) => {
    const riskConfig = {
      low: {
        variant: 'success' as const,
        text: '低风险',
        icon: '🟢'
      },
      medium: {
        variant: 'warning' as const,
        text: '中风险',
        icon: '🟡'
      },
      high: {
        variant: 'error' as const,
        text: '高风险',
        icon: '🟠'
      },
      critical: {
        variant: 'error' as const,
        text: '严重',
        icon: '🔴'
      }
    }

    const config = riskConfig[level]

    return (
      <Tag
        variant={config.variant}
        size={size}
        icon={showIcon ? <span>{config.icon}</span> : undefined}
        className={className}
        ref={ref}
      >
        {config.text}
      </Tag>
    )
  }
)

Tag.displayName = 'Tag'
StatusTag.displayName = 'StatusTag'
RiskTag.displayName = 'RiskTag'

export { 
  Tag, 
  StatusTag, 
  RiskTag,
  type TagProps,
  type StatusTagProps,
  type RiskTagProps }