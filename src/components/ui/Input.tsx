import React, { forwardRef, InputHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'filled' | 'flushed'
  inputSize?: 'sm' | 'md' | 'lg'
  error?: boolean
  helperText?: string
  label?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  onRightIconClick?: () => void
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: 'default' | 'filled' | 'flushed'
  inputSize?: 'sm' | 'md' | 'lg'
  error?: boolean
  helperText?: string
  label?: string
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className,
    variant = 'default',
    inputSize = 'md',
    error = false,
    helperText,
    label,
    leftIcon,
    rightIcon,
    onRightIconClick,
    id,
    ...props 
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`

    const baseStyles = `
      w-full rounded-md border transition-all duration-200 ease-in-out
      focus:outline-none focus:ring-2 focus:ring-offset-1
      disabled:opacity-50 disabled:cursor-not-allowed
      placeholder:text-neutral-400
    `

    const variants = {
      default: `
        border-neutral-300 bg-white
        focus:border-primary-500 focus:ring-primary-500/20
        hover:border-neutral-400
      `,
      filled: `
        border-transparent bg-neutral-100
        focus:border-primary-500 focus:ring-primary-500/20 focus:bg-white
        hover:bg-neutral-200
      `,
      flushed: `
        border-0 border-b-2 border-neutral-300 rounded-none bg-transparent
        focus:border-primary-500 focus:ring-0
        hover:border-neutral-400
      `
    }

    const sizes = {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4 text-sm',
      lg: 'h-12 px-4 text-base'
    }

    const errorStyles = error ? `
      border-error-500 focus:border-error-500 focus:ring-error-500/20
    ` : ''

    const iconPadding = {
      left: leftIcon ? 'pl-10' : '',
      right: rightIcon ? 'pr-10' : ''
    }

    return (
      <div className="w-full">
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-sm font-medium text-neutral-700 mb-2"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400">
              {leftIcon}
            </div>
          )}
          <input
            id={inputId}
            className={cn(
              baseStyles,
              variants[variant],
              sizes[inputSize],
              errorStyles,
              iconPadding.left,
              iconPadding.right,
              className
            )}
            ref={ref}
            {...props}
          />
          {rightIcon && (
            <div 
              className={cn(
                "absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400",
                onRightIconClick && "cursor-pointer hover:text-neutral-600"
              )}
              onClick={onRightIconClick}
            >
              {rightIcon}
            </div>
          )}
        </div>
        {helperText && (
          <p className={cn(
            "mt-2 text-sm",
            error ? "text-error-500" : "text-neutral-600"
          )}>
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ 
    className,
    variant = 'default',
    inputSize = 'md',
    error = false,
    helperText,
    label,
    resize = 'vertical',
    id,
    ...props 
  }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`

    const baseStyles = `
      w-full rounded-md border transition-all duration-200 ease-in-out
      focus:outline-none focus:ring-2 focus:ring-offset-1
      disabled:opacity-50 disabled:cursor-not-allowed
      placeholder:text-neutral-400
    `

    const variants = {
      default: `
        border-neutral-300 bg-white
        focus:border-primary-500 focus:ring-primary-500/20
        hover:border-neutral-400
      `,
      filled: `
        border-transparent bg-neutral-100
        focus:border-primary-500 focus:ring-primary-500/20 focus:bg-white
        hover:bg-neutral-200
      `,
      flushed: `
        border-0 border-b-2 border-neutral-300 rounded-none bg-transparent
        focus:border-primary-500 focus:ring-0
        hover:border-neutral-400
      `
    }

    const sizes = {
      sm: 'min-h-[80px] p-3 text-sm',
      md: 'min-h-[100px] p-4 text-sm',
      lg: 'min-h-[120px] p-4 text-base'
    }

    const resizeClasses = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize'
    }

    const errorStyles = error ? `
      border-error-500 focus:border-error-500 focus:ring-error-500/20
    ` : ''

    return (
      <div className="w-full">
        {label && (
          <label 
            htmlFor={textareaId}
            className="block text-sm font-medium text-neutral-700 mb-2"
          >
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          className={cn(
            baseStyles,
            variants[variant],
            sizes[inputSize],
            resizeClasses[resize],
            errorStyles,
            className
          )}
          ref={ref}
          {...props}
        />
        {helperText && (
          <p className={cn(
            "mt-2 text-sm",
            error ? "text-error-500" : "text-neutral-600"
          )}>
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
Textarea.displayName = 'Textarea'

export { Input, Textarea, type InputProps, type TextareaProps }