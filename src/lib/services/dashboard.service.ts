import type { DashboardResponse } from '@/lib/dtos/dashboard.dto'

export async function getDashboardData(): Promise<DashboardResponse> {
  return {
    stats: [
      {
        label: 'RICE Score',
        value: '85',
        change: '+8.2%',
        status: 'High',
        trend: 'up',
        sparkline: [52, 61, 58, 67, 72, 78, 85]
      },
      {
        label: 'PARCS Score',
        value: '72',
        change: '+5.4%',
        status: 'Good',
        trend: 'up',
        sparkline: [48, 52, 55, 60, 63, 68, 72]
      },
      {
        label: 'Active customers',
        value: '12,847',
        change: '+4.2%',
        status: 'Growing',
        trend: 'up',
        sparkline: [10200, 10800, 11100, 11500, 11900, 12400, 12847]
      },
      {
        label: 'Open cases',
        value: '342',
        change: '-12%',
        status: 'Watch',
        trend: 'down',
        sparkline: [410, 395, 380, 365, 355, 348, 342]
      }
    ],
    engagementTrend: [45, 62, 55, 78, 70, 88, 82],
    recentActivity: [
      { customer: 'Acme Corp', action: 'Contract renewed', time: '2h ago' },
      { customer: 'Globex LLC', action: 'Support case opened', time: '4h ago' },
      { customer: 'Initech', action: 'Health score updated', time: '6h ago' },
      { customer: 'Umbrella Co', action: 'QBR scheduled', time: '1d ago' },
      { customer: 'Stark Industries', action: 'Product adoption +8%', time: '1d ago' }
    ]
  }
}
