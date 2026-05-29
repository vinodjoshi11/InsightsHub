'use client'

import { DataTable, TableFilter, TablePagination, TableSearch, TableToolbar, type TableColumn } from '@/components/shared/DataTable'
import { PageError } from '@/components/shared/page-state'
import { TableSkeleton } from '@/components/shared/skeleton'
import { Badge } from '@/components/ui/badge'
import { useCustomers } from '@/hooks/use-customers'
import type { Customer } from '@/lib/dtos/customer.dto'

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'at-risk', label: 'At Risk' }
]

const STATUS_STYLES: Record<Customer['status'], string> = {
  active: 'bg-emerald-100 text-emerald-700',
  inactive: 'bg-muted text-muted-foreground',
  'at-risk': 'bg-amber-100 text-amber-700'
}

const STATUS_LABELS: Record<Customer['status'], string> = {
  active: 'Active',
  inactive: 'Inactive',
  'at-risk': 'At Risk'
}

// ─── Health bar cell ──────────────────────────────────────────────────────────

function HealthBar({ score }: { score: number }) {
  const color = score >= 75 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-400' : 'bg-red-400'
  return (
    <div className='flex items-center gap-2'>
      <div className='h-1.5 w-20 overflow-hidden rounded-full bg-muted'>
        <div className={`h-full rounded-full ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className='tabular-nums text-xs text-muted-foreground'>{score}</span>
    </div>
  )
}

import { AppDialog } from '@/components/shared/AppDialog'

// ─── Column definitions ───────────────────────────────────────────────────────

const COLUMNS: TableColumn<Customer>[] = [
  {
    key: 'name',
    header: 'Name',
    sortable: true,
    render: (c) => <span className='font-medium text-foreground'>{c.name}</span>
  },
  {
    key: 'company',
    header: 'Company',
    sortable: true,
    render: (c) => <span className='text-muted-foreground'>{c.company}</span>
  },
  {
    key: 'email',
    header: 'Email',
    sortable: true,
    render: (c) => <span className='text-muted-foreground'>{c.email}</span>
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    render: (c) => (
      <Badge className={STATUS_STYLES[c.status]}>{STATUS_LABELS[c.status]}</Badge>
    )
  },
  {
    key: 'healthScore',
    header: 'Health',
    sortable: true,
    render: (c) => <HealthBar score={c.healthScore} />
  },
  {
    key: 'joinedAt',
    header: 'Joined',
    sortable: true,
    className: 'tabular-nums',
    render: (c) =>
      new Date(c.joinedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
  }
]

// ─── View ─────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CustomerForm } from './customer-form'

export function CustomersView() {
  const { data, loading, error, query, setQuery, refetch } = useCustomers()
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleSort = (field: string) => {
    setQuery({
      sortField: field as any,
      sortDirection: query.sortField === field && query.sortDirection === 'asc' ? 'desc' : 'asc'
    })
  }

  return (
    <>
      <AppDialog 
        isOpen={isFormOpen} 
        onOpenChange={setIsFormOpen} 
        title="Add Customer" 
        description="Enter the details for the new customer below."
        footer={<div />} // using custom footer built into form itself
      >
        <CustomerForm 
          onSuccess={() => {
            setIsFormOpen(false)
            refetch()
          }} 
          onCancel={() => setIsFormOpen(false)} 
        />
      </AppDialog>

      <header className='mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4'>
        <div>
          <p className='text-xs font-medium uppercase tracking-widest text-max-teal'>Directory</p>
          <h1 className='mt-1 text-2xl font-semibold tracking-tight sm:text-3xl'>Customers</h1>
          <p className='mt-1 text-sm text-muted-foreground'>
            Search, filter, and manage your customer accounts.
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)} className='bg-max-teal hover:bg-max-teal-light text-white w-full sm:w-auto'>
          Add Customer
        </Button>
      </header>

      <div className='space-y-4'>
        {/* Filters */}
        <TableToolbar>
          <TableSearch
            value={query.search ?? ''}
            onChange={(v) => setQuery({ search: v })}
            placeholder='Search name, email, company…'
          />
          <TableFilter
            label='Status'
            options={STATUS_OPTIONS}
            value={query.status ?? 'all'}
            onChange={(v) => setQuery({ status: v as typeof query.status })}
          />
        </TableToolbar>

        {/* Table */}
        {loading && <TableSkeleton rows={10} cols={6} />}
        {error && <PageError message={error} onRetry={refetch} />}

        {!loading && !error && data && (
          <>
            <DataTable
              columns={COLUMNS}
              rows={data.items}
              rowKey={(c) => c.id}
              emptyMessage='No customers match your filters'
              sortField={query.sortField}
              sortDirection={query.sortDirection}
              onSort={handleSort}
            />
            <TablePagination
              page={data.page}
              totalPages={data.totalPages}
              total={data.total}
              pageSize={data.pageSize}
              onPageChange={(p) => setQuery({ page: p })}
            />
          </>
        )}
      </div>
    </>
  )
}
