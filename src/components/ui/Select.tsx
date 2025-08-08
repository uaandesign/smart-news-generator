import React, { useState, useRef, useEffect, forwardRef } from 'react'
import { ChevronDownIcon, CheckIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps {
  options: SelectOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  error?: boolean
  helperText?: string
  label?: string
  variant?: 'default' | 'filled' | 'flushed'
  size?: 'sm' | 'md' | 'lg'
  searchable?: boolean
  clearable?: boolean
  className?: string
}

const Select = forwardRef<HTMLDivElement, SelectProps>(
  ({
    options = [],
    value,
    onChange,
    placeholder = '请选择...',
    disabled = false,
    error = false,
    helperText,
    label,
    variant = 'default',
    size: selectSize = 'md',
    searchable = false,
    clearable = false,
    className
  }, ref) => {
    const [isOpen, setIsOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [highlightedIndex, setHighlightedIndex] = useState(-1)
    const selectRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const selectId = `select-${Math.random().toString(36).substr(2, 9)}`

    const filteredOptions = searchable && searchTerm
      ? options.filter(option => 
          option.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : options

    const selectedOption = options.find(option => option.value === value)

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
          setIsOpen(false)
          setSearchTerm('')
          setHighlightedIndex(-1)
        }
      }

      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    useEffect(() => {
      if (isOpen && searchable && inputRef.current) {
        inputRef.current.focus()
      }
    }, [isOpen, searchable])

    useEffect(() => {
      setHighlightedIndex(-1)
    }, [searchTerm])

    const handleKeyDown = (event: React.KeyboardEvent) => {
      switch (event.key) {
        case 'Enter':
        case ' ':
          event.preventDefault()
          if (isOpen && highlightedIndex >= 0) {
            const option = filteredOptions[highlightedIndex]
            if (option && !option.disabled) {
              onChange?.(option.value)
              setIsOpen(false)
              setSearchTerm('')
            }
          } else {
            setIsOpen(!isOpen)
          }
          break
        case 'ArrowDown':
          event.preventDefault()
          if (!isOpen) {
            setIsOpen(true)
          } else {
            setHighlightedIndex(prev => 
              prev < filteredOptions.length - 1 ? prev + 1 : 0
            )
          }
          break
        case 'ArrowUp':
          event.preventDefault()
          if (isOpen) {
            setHighlightedIndex(prev => 
              prev > 0 ? prev - 1 : filteredOptions.length - 1
            )
          }
          break
        case 'Escape':
          setIsOpen(false)
          setSearchTerm('')
          setHighlightedIndex(-1)
          break
      }
    }

    const baseStyles = `
      relative w-full rounded-md border transition-all duration-200 ease-in-out
      focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-1
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    `

    const variants = {
      default: `
        border-neutral-300 bg-white
        focus-within:border-primary-500 focus-within:ring-primary-500/20
        hover:border-neutral-400
      `,
      filled: `
        border-transparent bg-neutral-100
        focus-within:border-primary-500 focus-within:ring-primary-500/20 focus-within:bg-white
        hover:bg-neutral-200
      `,
      flushed: `
        border-0 border-b-2 border-neutral-300 rounded-none bg-transparent
        focus-within:border-primary-500 focus-within:ring-0
        hover:border-neutral-400
      `
    }

    const sizes = {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4 text-sm',
      lg: 'h-12 px-4 text-base'
    }

    const errorStyles = error ? `
      border-error-500 focus-within:border-error-500 focus-within:ring-error-500/20
    ` : ''

    const handleOptionClick = (option: SelectOption) => {
      if (option.disabled) return
      onChange?.(option.value)
      setIsOpen(false)
      setSearchTerm('')
      setHighlightedIndex(-1)
    }

    const handleClear = (event: React.MouseEvent) => {
      event.stopPropagation()
      onChange?.('')
    }

    return (
      <div className="w-full">
        {label && (
          <label 
            htmlFor={selectId}
            className="block text-sm font-medium text-neutral-700 mb-2"
          >
            {label}
          </label>
        )}
        <div 
          ref={selectRef}
          className={cn(
            baseStyles,
            variants[variant],
            sizes[selectSize],
            errorStyles,
            className
          )}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          tabIndex={disabled ? -1 : 0}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          id={selectId}
        >
          <div className="flex items-center justify-between w-full h-full">
            {searchable && isOpen ? (
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none"
                placeholder={placeholder}
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <span className={cn(
                "flex-1 truncate",
                !selectedOption && "text-neutral-400"
              )}>
                {selectedOption?.label || placeholder}
              </span>
            )}
            <div className="flex items-center space-x-1">
              {clearable && value && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1 hover:bg-neutral-100 rounded"
                  tabIndex={-1}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              <ChevronDownIcon 
                className={cn(
                  "w-4 h-4 text-neutral-400 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              />
            </div>
          </div>

          {/* Dropdown */}
          {isOpen && (
            <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-neutral-200 rounded-md shadow-lg max-h-60 overflow-auto">
              {filteredOptions.length === 0 ? (
                <div className="px-4 py-2 text-sm text-neutral-500">
                  {searchable ? '未找到匹配项' : '暂无选项'}
                </div>
              ) : (
                filteredOptions.map((option, index) => (
                  <div
                    key={option.value}
                    className={cn(
                      "flex items-center justify-between px-4 py-2 text-sm cursor-pointer transition-colors",
                      option.disabled && "opacity-50 cursor-not-allowed",
                      !option.disabled && "hover:bg-neutral-50",
                      index === highlightedIndex && "bg-neutral-100",
                      option.value === value && "bg-primary-50 text-primary-700"
                    )}
                    onClick={() => handleOptionClick(option)}
                    role="option"
                    aria-selected={option.value === value}
                  >
                    <span className="truncate">{option.label}</span>
                    {option.value === value && (
                      <CheckIcon className="w-4 h-4 text-primary-600" />
                    )}
                  </div>
                ))
              )}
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

Select.displayName = 'Select'

export { Select }