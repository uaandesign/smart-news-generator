import React, { createContext, useContext, useState, forwardRef } from 'react'
import { cn } from '../../lib/utils'

interface TabsContextType {
  activeTab: string
  onTabChange: (value: string) => void
  variant: 'default' | 'pills' | 'underline'
  size: 'sm' | 'md' | 'lg'
}

const TabsContext = createContext<TabsContextType | undefined>(undefined)

const useTabsContext = () => {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs provider')
  }
  return context
}

interface TabsProps {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  variant?: 'default' | 'pills' | 'underline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
}

interface TabsListProps {
  className?: string
  children: React.ReactNode
}

interface TabsTriggerProps {
  value: string
  disabled?: boolean
  className?: string
  children: React.ReactNode
}

interface TabsContentProps {
  value: string
  className?: string
  children: React.ReactNode
}

const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  ({ 
    defaultValue, 
    value, 
    onValueChange, 
    variant = 'default', 
    size = 'md',
    className, 
    children 
  }, ref) => {
    const [internalValue, setInternalValue] = useState(defaultValue || '')
    const activeTab = value !== undefined ? value : internalValue

    const handleTabChange = (newValue: string) => {
      if (value === undefined) {
        setInternalValue(newValue)
      }
      onValueChange?.(newValue)
    }

    return (
      <TabsContext.Provider value={{
        activeTab,
        onTabChange: handleTabChange,
        variant,
        size
      }}>
        <div className={cn('w-full', className)} ref={ref}>
          {children}
        </div>
      </TabsContext.Provider>
    )
  }
)

const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, children }, ref) => {
    const { variant, size } = useTabsContext()

    const baseStyles = 'flex items-center'
    
    const variants = {
      default: 'border-b border-neutral-200',
      pills: 'bg-neutral-100 p-1 rounded-lg',
      underline: 'border-b border-neutral-200'
    }

    const sizes = {
      sm: 'gap-1',
      md: 'gap-2',
      lg: 'gap-3'
    }

    return (
      <div
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        role="tablist"
      >
        {children}
      </div>
    )
  }
)

const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, disabled = false, className, children }, ref) => {
    const { activeTab, onTabChange, variant, size } = useTabsContext()
    const isActive = activeTab === value

    const handleClick = () => {
      if (!disabled) {
        onTabChange(value)
      }
    }

    const baseStyles = `
      inline-flex items-center justify-center whitespace-nowrap font-medium
      transition-all duration-200 ease-in-out
      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500
      disabled:opacity-50 disabled:cursor-not-allowed
    `

    const variants = {
      default: cn(
        'border-b-2 border-transparent hover:text-primary-600',
        isActive && 'border-primary-600 text-primary-600',
        !isActive && 'text-neutral-600 hover:border-neutral-300'
      ),
      pills: cn(
        'rounded-md px-3 py-1.5',
        isActive && 'bg-white text-primary-600 shadow-sm',
        !isActive && 'text-neutral-600 hover:bg-white/50'
      ),
      underline: cn(
        'border-b-2 border-transparent hover:text-primary-600 relative',
        'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5',
        'after:bg-primary-600 after:transform after:scale-x-0 after:transition-transform after:duration-200',
        isActive && 'text-primary-600 after:scale-x-100',
        !isActive && 'text-neutral-600'
      )
    }

    const sizes = {
      sm: variant === 'pills' ? 'px-2 py-1 text-sm' : 'px-3 py-2 text-sm',
      md: variant === 'pills' ? 'px-3 py-1.5 text-sm' : 'px-4 py-3 text-sm',
      lg: variant === 'pills' ? 'px-4 py-2 text-base' : 'px-6 py-4 text-base'
    }

    return (
      <button
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        role="tab"
        aria-selected={isActive}
        aria-controls={`tabpanel-${value}`}
        tabIndex={isActive ? 0 : -1}
        disabled={disabled}
        onClick={handleClick}
      >
        {children}
      </button>
    )
  }
)

const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, className, children }, ref) => {
    const { activeTab } = useTabsContext()
    const isActive = activeTab === value

    if (!isActive) return null

    return (
      <div
        className={cn(
          'mt-4 focus:outline-none',
          className
        )}
        ref={ref}
        role="tabpanel"
        id={`tabpanel-${value}`}
        aria-labelledby={`tab-${value}`}
        tabIndex={0}
      >
        {children}
      </div>
    )
  }
)

interface TabItem {
  value: string
  label: React.ReactNode
  content: React.ReactNode
  disabled?: boolean
}

interface SimpleTabsProps {
  items: TabItem[]
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  variant?: 'default' | 'pills' | 'underline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SimpleTabs = forwardRef<HTMLDivElement, SimpleTabsProps>(
  ({ items, ...tabsProps }, ref) => {
    return (
      <Tabs {...tabsProps} ref={ref}>
        <TabsList>
          {items.map((item) => (
            <TabsTrigger 
              key={item.value} 
              value={item.value}
              disabled={item.disabled}
            >
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {items.map((item) => (
          <TabsContent key={item.value} value={item.value}>
            {item.content}
          </TabsContent>
        ))}
      </Tabs>
    )
  }
)

Tabs.displayName = 'Tabs'
TabsList.displayName = 'TabsList'
TabsTrigger.displayName = 'TabsTrigger'
TabsContent.displayName = 'TabsContent'
SimpleTabs.displayName = 'SimpleTabs'

export { 
  Tabs, 
  TabsList, 
  TabsTrigger, 
  TabsContent,
  SimpleTabs,
  type TabsProps,
  type TabsListProps,
  type TabsTriggerProps,
  type TabsContentProps,
  type SimpleTabsProps,
  type TabItem
}