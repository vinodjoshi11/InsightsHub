import type { CustomerListQuery, CustomerListResponse } from '@/lib/dtos/customer.dto'

const MOCK_CUSTOMERS = [
  { id: '1', name: 'Alice Johnson', email: 'alice@acmecorp.com', company: 'Acme Corp', status: 'active' as const, healthScore: 92, joinedAt: '2023-01-15' },
  { id: '2', name: 'Bob Martinez', email: 'bob@globex.com', company: 'Globex LLC', status: 'at-risk' as const, healthScore: 41, joinedAt: '2022-11-03' },
  { id: '3', name: 'Carol White', email: 'carol@initech.com', company: 'Initech', status: 'active' as const, healthScore: 78, joinedAt: '2023-04-22' },
  { id: '4', name: 'David Kim', email: 'david@umbrella.com', company: 'Umbrella Co', status: 'inactive' as const, healthScore: 55, joinedAt: '2022-08-10' },
  { id: '5', name: 'Eva Chen', email: 'eva@stark.com', company: 'Stark Industries', status: 'active' as const, healthScore: 88, joinedAt: '2023-06-01' },
  { id: '6', name: 'Frank Lee', email: 'frank@wayne.com', company: 'Wayne Enterprises', status: 'active' as const, healthScore: 95, joinedAt: '2021-12-20' },
  { id: '7', name: 'Grace Park', email: 'grace@oscorp.com', company: 'Oscorp', status: 'at-risk' as const, healthScore: 33, joinedAt: '2023-02-14' },
  { id: '8', name: 'Henry Brown', email: 'henry@cyberdyne.com', company: 'Cyberdyne', status: 'inactive' as const, healthScore: 60, joinedAt: '2022-05-30' },
  { id: '9', name: 'Iris Patel', email: 'iris@weyland.com', company: 'Weyland Corp', status: 'active' as const, healthScore: 81, joinedAt: '2023-07-18' },
  { id: '10', name: 'James Wilson', email: 'james@soylent.com', company: 'Soylent Corp', status: 'at-risk' as const, healthScore: 47, joinedAt: '2022-09-05' },
  { id: '11', name: 'Karen Scott', email: 'karen@tyrell.com', company: 'Tyrell Corp', status: 'active' as const, healthScore: 74, joinedAt: '2023-03-11' },
  { id: '12', name: 'Leo Turner', email: 'leo@nakatomi.com', company: 'Nakatomi Corp', status: 'inactive' as const, healthScore: 52, joinedAt: '2022-07-25' }
]

export async function getCustomers(query: CustomerListQuery): Promise<CustomerListResponse> {
  const { search, status, page, pageSize } = query

  let filtered = MOCK_CUSTOMERS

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

  const total = filtered.length
  const totalPages = Math.ceil(total / pageSize)
  const start = (page - 1) * pageSize
  const items = filtered.slice(start, start + pageSize)

  return { items, total, page, pageSize, totalPages }
}
