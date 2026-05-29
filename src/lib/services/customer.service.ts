import type { CustomerListQuery, CustomerListResponse, CustomerCreate, Customer } from '@/lib/dtos/customer.dto'

const firstNames = ['Alice', 'Bob', 'Carol', 'David', 'Eva', 'Frank', 'Grace', 'Henry', 'Iris', 'James', 'Karen', 'Leo', 'Mia', 'Noah', 'Olivia', 'Paul', 'Quinn', 'Rachel', 'Sam', 'Tom', 'Ursula', 'Victor', 'Wendy', 'Xavier', 'Yara', 'Zane']
const lastNames = ['Johnson', 'Martinez', 'White', 'Kim', 'Chen', 'Lee', 'Park', 'Brown', 'Patel', 'Wilson', 'Scott', 'Turner', 'Adams', 'Baker', 'Carter', 'Davis']
const companies = ['Acme Corp', 'Globex LLC', 'Initech', 'Umbrella Co', 'Stark Industries', 'Wayne Enterprises', 'Oscorp', 'Cyberdyne', 'Weyland Corp', 'Soylent Corp', 'Tyrell Corp', 'Nakatomi Corp']
const statuses = ['active', 'inactive', 'at-risk'] as const

import { readDB, writeDB } from '@/lib/utils/db.util'

const DEFAULT_CUSTOMERS: Customer[] = Array.from({ length: 55 }).map((_, i) => ({
  id: String(i + 1),
  name: `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`,
  email: `${firstNames[i % firstNames.length].toLowerCase()}@${companies[i % companies.length].replace(/\s/g, '').toLowerCase()}.com`,
  company: companies[i % companies.length],
  status: statuses[i % statuses.length],
  healthScore: Math.floor(Math.random() * 100),
  joinedAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString()
}))

export async function createCustomer(data: CustomerCreate): Promise<Customer> {
  const currentDb = readDB<Customer[]>(DEFAULT_CUSTOMERS)
  const newCustomer: Customer = {
    ...data,
    id: String(Date.now()),
    joinedAt: new Date().toISOString()
  }
  const updatedDb = [newCustomer, ...currentDb]
  writeDB(updatedDb)
  return newCustomer
}

export async function getCustomers(query: CustomerListQuery): Promise<CustomerListResponse> {
  const { search, status, page, pageSize, sortField, sortDirection } = query

  let filtered = readDB<Customer[]>(DEFAULT_CUSTOMERS)

  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q)
    )
  }

  if (status && status !== 'all') {
    filtered = filtered.filter((c) => c.status === status)
  }

  if (sortField) {
    filtered = [...filtered].sort((a, b) => {
      const aVal = a[sortField as keyof Customer] ?? ''
      const bVal = b[sortField as keyof Customer] ?? ''
      
      const modifier = sortDirection === 'desc' ? -1 : 1
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return aVal.localeCompare(bVal) * modifier
      }
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * modifier
      }
      return 0
    })
  }

  const total = filtered.length
  const totalPages = Math.ceil(total / pageSize)
  const start = (page - 1) * pageSize
  const items = filtered.slice(start, start + pageSize)

  return { items, total, page, pageSize, totalPages }
}
