import React, { forwardRef, TableHTMLAttributes, ThHTMLAttributes, TdHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'
import { ChevronUpIcon, ChevronDownIcon } from 'lucide-react'

interface TableColumn<T = any> {
  key: string
  title: string
  dataIndex?: keyof T
  width?: string | number
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  render?: (value: any, record: T, index: number) => React.ReactNode
  className?: string
}

interface TableProps<T = any> extends Omit<TableHTMLAttributes<HTMLTableElement>, 'onChange'> {
  columns: TableColumn<T>[]
  data: T[]
  loading?: boolean
  empty?: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  striped?: boolean
  hoverable?: boolean
  bordered?: boolean
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  onSort?: (key: string, order: 'asc' | 'desc') => void
  rowKey?: keyof T | ((record: T) => string)
  onRowClick?: (record: T, index: number) => void
  rowClassName?: string | ((record: T, index: number) => string)
  pagination?: {
    current: number
    pageSize: number
    total: number
    onChange: (page: number, pageSize: number) => void
    showSizeChanger?: boolean
    showQuickJumper?: boolean
    showTotal?: (total: number, range: [number, number]) => React.ReactNode
  }
}

interface TableHeaderProps extends ThHTMLAttributes<HTMLTableCellElement> {
  sortable?: boolean
  sortOrder?: 'asc' | 'desc' | null
  onSort?: () => void
}

interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  align?: 'left' | 'center' | 'right'
}

const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ 
    className,
    columns,
    data,
    loading = false,
    empty,
    size = 'md',
    striped = false,
    hoverable = true,
    bordered = false,
    sortBy,
    sortOrder,
    onSort,
    rowKey = 'id',
    onRowClick,
    rowClassName,
    pagination,
    ...props 
  }, ref) => {
    const getRowKey = (record: any, index: number): string => {
      if (typeof rowKey === 'function') {
        return rowKey(record)
      }
      return record[rowKey] || index.toString()
    }

    const handleSort = (key: string) => {
      if (!onSort) return
      
      let newOrder: 'asc' | 'desc' = 'asc'
      if (sortBy === key && sortOrder === 'asc') {
        newOrder = 'desc'
      }
      onSort(key, newOrder)
    }

    const handleRowClick = (record: any, index: number) => {
      if (onRowClick) {
        onRowClick(record, index)
      }
    }

    const getRowClassName = (record: any, index: number): string => {
      if (typeof rowClassName === 'function') {
        return rowClassName(record, index)
      }
      return rowClassName || ''
    }

    const sizes = {
      sm: 'text-sm',
      md: 'text-sm',
      lg: 'text-base'
    }

    const cellPadding = {
      sm: 'px-3 py-2',
      md: 'px-4 py-3',
      lg: 'px-6 py-4'
    }

    const LoadingOverlay = () => (
      <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
          <span className="text-neutral-600">加载中...</span>
        </div>
      </div>
    )

    const EmptyState = () => (
      <tr>
        <td colSpan={columns.length} className="text-center py-12">
          {empty || (
            <div className="text-neutral-500">
              <div className="text-4xl mb-2">📋</div>
              <div>暂无数据</div>
            </div>
          )}
        </td>
      </tr>
    )

    return (
      <div className="relative">
        <div className="overflow-x-auto">
          <table
            className={cn(
              "w-full border-collapse",
              sizes[size],
              bordered && "border border-neutral-200",
              className
            )}
            ref={ref}
            {...props}
          >
            <thead className="bg-neutral-50">
              <tr>
                {columns.map((column) => (
                  <TableHeader
                    key={column.key}
                    className={cn(
                      cellPadding[size],
                      "font-medium text-neutral-700 border-b border-neutral-200",
                      column.align === 'center' && "text-center",
                      column.align === 'right' && "text-right",
                      column.className
                    )}
                    style={{ width: column.width }}
                    sortable={column.sortable}
                    sortOrder={sortBy === column.key ? sortOrder : null}
                    onSort={() => handleSort(column.key)}
                  >
                    {column.title}
                  </TableHeader>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <EmptyState />
              ) : (
                data.map((record, index) => (
                  <tr
                    key={getRowKey(record, index)}
                    className={cn(
                      "border-b border-neutral-100 transition-colors",
                      hoverable && "hover:bg-neutral-50",
                      striped && index % 2 === 1 && "bg-neutral-25",
                      onRowClick && "cursor-pointer",
                      getRowClassName(record, index)
                    )}
                    onClick={() => handleRowClick(record, index)}
                  >
                    {columns.map((column) => {
                      const value = column.dataIndex ? record[column.dataIndex] : record
                      const content = column.render 
                        ? column.render(value, record, index)
                        : value

                      return (
                        <TableCell
                          key={column.key}
                          className={cn(
                            cellPadding[size],
                            column.className
                          )}
                          align={column.align}
                        >
                          {content}
                        </TableCell>
                      )
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {loading && <LoadingOverlay />}
        
        {pagination && (
          <TablePagination {...pagination} />
        )}
      </div>
    )
  }
)

const TableHeader = forwardRef<HTMLTableCellElement, TableHeaderProps>(
  ({ className, children, sortable, sortOrder, onSort, ...props }, ref) => {
    return (
      <th
        className={cn(
          "select-none",
          sortable && "cursor-pointer hover:bg-neutral-100",
          className
        )}
        onClick={sortable ? onSort : undefined}
        ref={ref}
        {...props}
      >
        <div className="flex items-center justify-between">
          <span>{children}</span>
          {sortable && (
            <div className="flex flex-col ml-2">
              <ChevronUpIcon 
                className={cn(
                  "h-3 w-3 -mb-1",
                  sortOrder === 'asc' ? "text-primary-600" : "text-neutral-400"
                )}
              />
              <ChevronDownIcon 
                className={cn(
                  "h-3 w-3",
                  sortOrder === 'desc' ? "text-primary-600" : "text-neutral-400"
                )}
              />
            </div>
          )}
        </div>
      </th>
    )
  }
)

const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, align = 'left', ...props }, ref) => {
    const alignClasses = {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right'
    }

    return (
      <td
        className={cn(
          "text-neutral-700",
          alignClasses[align],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

const TablePagination: React.FC<NonNullable<TableProps['pagination']>> = ({
  current,
  pageSize,
  total,
  onChange,
  showSizeChanger = true,
  showQuickJumper = false,
  showTotal
}) => {
  const totalPages = Math.ceil(total / pageSize)
  const startIndex = (current - 1) * pageSize + 1
  const endIndex = Math.min(current * pageSize, total)

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onChange(page, pageSize)
    }
  }

  const handleSizeChange = (newSize: number) => {
    onChange(1, newSize)
  }

  const renderPageNumbers = () => {
    const pages = []
    const showPages = 5
    let start = Math.max(1, current - Math.floor(showPages / 2))
    let end = Math.min(totalPages, start + showPages - 1)
    
    if (end - start + 1 < showPages) {
      start = Math.max(1, end - showPages + 1)
    }

    for (let i = start; i <= end; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={cn(
            "px-3 py-1 text-sm border rounded transition-colors",
            i === current
              ? "bg-primary-600 text-white border-primary-600"
              : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50"
          )}
        >
          {i}
        </button>
      )
    }

    return pages
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-200">
      <div className="flex items-center space-x-4">
        {showTotal && (
          <span className="text-sm text-neutral-600">
            {showTotal(total, [startIndex, endIndex])}
          </span>
        )}
        {showSizeChanger && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-neutral-600">每页</span>
            <select
              value={pageSize}
              onChange={(e) => handleSizeChange(Number(e.target.value))}
              className="px-2 py-1 text-sm border border-neutral-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {[10, 20, 50, 100].map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
            <span className="text-sm text-neutral-600">条</span>
          </div>
        )}
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handlePageChange(current - 1)}
          disabled={current <= 1}
          className="px-3 py-1 text-sm border border-neutral-300 rounded bg-white text-neutral-700 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          上一页
        </button>
        
        {renderPageNumbers()}
        
        <button
          onClick={() => handlePageChange(current + 1)}
          disabled={current >= totalPages}
          className="px-3 py-1 text-sm border border-neutral-300 rounded bg-white text-neutral-700 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          下一页
        </button>
      </div>
    </div>
  )
}

Table.displayName = 'Table'
TableHeader.displayName = 'TableHeader'
TableCell.displayName = 'TableCell'

export { 
  Table, 
  TableHeader, 
  TableCell,
  type TableProps,
  type TableColumn,
  type TableHeaderProps,
  type TableCellProps
}