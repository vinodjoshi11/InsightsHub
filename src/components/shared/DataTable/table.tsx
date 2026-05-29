'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeaderCell,
  TableRow
} from '@/components/ui/table'
import { cn } from '@/lib/utils'

export interface TableColumn<T> {
  key: string
  header: string
  className?: string
  render: (row: T) => React.ReactNode
}

interface DataTableProps<T> {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string
  emptyMessage?: string
  className?: string
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  emptyMessage,
  className
}: DataTableProps<T>) {
  if (rows.length === 0) {
    return <TableEmpty message={emptyMessage} />
  }

  return (
    <Table className={cn(className)}>
      <TableHead>
        <TableRow className='hover:bg-transparent'>
          {columns.map((col) => (
            <TableHeaderCell key={col.key} className={col.className}>
              {col.header}
            </TableHeaderCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={rowKey(row)}>
            {columns.map((col) => (
              <TableCell key={col.key} className={col.className}>
                {col.render(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
