import React, { forwardRef, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/utils'
import { X } from 'lucide-react'
import { Button } from './Button'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closable?: boolean
  maskClosable?: boolean
  className?: string
  overlayClassName?: string
  footer?: React.ReactNode
  centered?: boolean
}

interface ModalHeaderProps {
  title?: string
  onClose?: () => void
  closable?: boolean
  children?: React.ReactNode
  className?: string
}

interface ModalBodyProps {
  children: React.ReactNode
  className?: string
}

interface ModalFooterProps {
  children: React.ReactNode
  className?: string
  justify?: 'start' | 'center' | 'end' | 'between'
}

const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ 
    open,
    onClose,
    title,
    children,
    size = 'md',
    closable = true,
    maskClosable = true,
    className,
    overlayClassName,
    footer,
    centered = true
  }, ref) => {
    const modalRef = useRef<HTMLDivElement>(null)
    const previousActiveElement = useRef<HTMLElement | null>(null)

    useEffect(() => {
      if (open) {
        // 保存当前焦点元素
        previousActiveElement.current = document.activeElement as HTMLElement
        
        // 阻止背景滚动
        document.body.style.overflow = 'hidden'
        
        // 设置焦点到模态框
        setTimeout(() => {
          modalRef.current?.focus()
        }, 0)
      } else {
        // 恢复背景滚动
        document.body.style.overflow = ''
        
        // 恢复焦点
        if (previousActiveElement.current) {
          previousActiveElement.current.focus()
        }
      }

      return () => {
        document.body.style.overflow = ''
      }
    }, [open])

    useEffect(() => {
      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && closable) {
          onClose()
        }
      }

      if (open) {
        document.addEventListener('keydown', handleEscape)
        return () => document.removeEventListener('keydown', handleEscape)
      }
    }, [open, closable, onClose])

    const handleOverlayClick = (event: React.MouseEvent) => {
      if (event.target === event.currentTarget && maskClosable) {
        onClose()
      }
    }

    const sizes = {
      sm: 'max-w-md',
      md: 'max-w-lg',
      lg: 'max-w-2xl',
      xl: 'max-w-4xl',
      full: 'max-w-[95vw] max-h-[95vh]'
    }

    if (!open) return null

    const modalContent = (
      <div
        className={cn(
          "fixed inset-0 z-modal flex items-center justify-center p-4",
          !centered && "items-start pt-16",
          overlayClassName
        )}
        onClick={handleOverlayClick}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        
        {/* Modal */}
        <div
          ref={modalRef}
          className={cn(
            "relative bg-white rounded-lg shadow-xl",
            "transform transition-all duration-300 ease-out",
            "focus:outline-none",
            !className?.includes('w-') && "w-full",
            !className?.includes('w-') && sizes[size],
            size === 'full' && "h-full",
            className
          )}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? 'modal-title' : undefined}
        >
          {/* Header */}
          {(title || closable) && (
            <ModalHeader 
              title={title} 
              onClose={onClose} 
              closable={closable}
            />
          )}
          
          {/* Body */}
          <ModalBody className={cn(
            (title || closable) && "pt-0",
            footer && "pb-0",
            className?.includes('flex') && "flex-1 overflow-hidden"
          )}>
            {children}
          </ModalBody>
          
          {/* Footer */}
          {footer && (
            <ModalFooter>
              {footer}
            </ModalFooter>
          )}
        </div>
      </div>
    )

    return createPortal(modalContent, document.body)
  }
)

const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(
  ({ title, onClose, closable = true, children, className }, ref) => {
    return (
      <div
        className={cn(
          "flex items-center justify-between p-6 border-b border-neutral-200",
          className
        )}
        ref={ref}
      >
        <div className="flex-1">
          {title && (
            <h2 
              id="modal-title"
              className="text-lg font-semibold text-neutral-900"
            >
              {title}
            </h2>
          )}
          {children}
        </div>
        {closable && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="ml-4 p-2 h-8 w-8"
            aria-label="关闭"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    )
  }
)

const ModalBody = forwardRef<HTMLDivElement, ModalBodyProps>(
  ({ children, className }, ref) => {
    return (
      <div
        className={cn("p-6", className)}
        ref={ref}
      >
        {children}
      </div>
    )
  }
)

const ModalFooter = forwardRef<HTMLDivElement, ModalFooterProps>(
  ({ children, className, justify = 'end' }, ref) => {
    const justifyClasses = {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between'
    }

    return (
      <div
        className={cn(
          "flex items-center gap-3 p-6 border-t border-neutral-200 flex-shrink-0",
          justifyClasses[justify],
          className
        )}
        ref={ref}
      >
        {children}
      </div>
    )
  }
)

Modal.displayName = 'Modal'
ModalHeader.displayName = 'ModalHeader'
ModalBody.displayName = 'ModalBody'
ModalFooter.displayName = 'ModalFooter'

export { 
  Modal, 
  ModalHeader, 
  ModalBody, 
  ModalFooter,
  type ModalProps,
  type ModalHeaderProps,
  type ModalBodyProps,
  type ModalFooterProps }