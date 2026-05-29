import type { AboutResponse } from '@/lib/dtos/about.dto'

export async function getAboutData(): Promise<AboutResponse> {
  return {
    title: 'About Max Group',
    mission:
      'Help customer-facing teams see health, engagement, and risk in one place.',
    description:
      'Max Group is a sample workspace for exploring account insights, activity, and AI-assisted summaries. Built with the maxgroup teal brand palette (#005151) and AIExplorer-style architecture.',
    founded: '2024',
    team: [
      { name: 'Alex Morgan', role: 'Product Lead' },
      { name: 'Jordan Lee', role: 'Engineering' },
      { name: 'Sam Patel', role: 'Customer Success' }
    ]
  }
}
