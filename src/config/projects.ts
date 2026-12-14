export type ServiceKey = 'system' | 'web' | 'support'

export type ProjectCapture = {
  id: string
  width: number
  height: number
  full: string
  compact: string
  thumbnail: string
}

export const alonsoCaptures: readonly ProjectCapture[] = [
  {
    id: 'dashboard',
    width: 1265,
    height: 1020,
    full: new URL('../assets/projects/alonso/dashboard.webp', import.meta.url).href,
    compact: new URL('../assets/projects/alonso/dashboard-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/alonso/dashboard-thumb.webp', import.meta.url).href,
  },
  {
    id: 'calendarDashboard',
    width: 1265,
    height: 781,
    full: new URL('../assets/projects/alonso/calendarDashboard.webp', import.meta.url).href,
    compact: new URL('../assets/projects/alonso/calendarDashboard-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/alonso/calendarDashboard-thumb.webp', import.meta.url).href,
  },
  {
    id: 'worksheets',
    width: 1265,
    height: 890,
    full: new URL('../assets/projects/alonso/worksheets.webp', import.meta.url).href,
    compact: new URL('../assets/projects/alonso/worksheets-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/alonso/worksheets-thumb.webp', import.meta.url).href,
  },
  {
    id: 'workCalendar',
    width: 1280,
    height: 720,
    full: new URL('../assets/projects/alonso/workCalendar.webp', import.meta.url).href,
    compact: new URL('../assets/projects/alonso/workCalendar-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/alonso/workCalendar-thumb.webp', import.meta.url).href,
  },
  {
    id: 'orderCalendar',
    width: 1265,
    height: 846,
    full: new URL('../assets/projects/alonso/orderCalendar.webp', import.meta.url).href,
    compact: new URL('../assets/projects/alonso/orderCalendar-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/alonso/orderCalendar-thumb.webp', import.meta.url).href,
  },
  {
    id: 'orderHistory',
    width: 1280,
    height: 720,
    full: new URL('../assets/projects/alonso/orderHistory.webp', import.meta.url).href,
    compact: new URL('../assets/projects/alonso/orderHistory-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/alonso/orderHistory-thumb.webp', import.meta.url).href,
  },
  {
    id: 'progress',
    width: 1265,
    height: 1399,
    full: new URL('../assets/projects/alonso/progress.webp', import.meta.url).href,
    compact: new URL('../assets/projects/alonso/progress-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/alonso/progress-thumb.webp', import.meta.url).href,
  },
  {
    id: 'worker',
    width: 1265,
    height: 993,
    full: new URL('../assets/projects/alonso/worker.webp', import.meta.url).href,
    compact: new URL('../assets/projects/alonso/worker-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/alonso/worker-thumb.webp', import.meta.url).href,
  },
]

export const alonsoCover = new URL('../assets/projects/alonso/cover.webp', import.meta.url).href
export const alonsoCoverCompact = new URL('../assets/projects/alonso/cover-480.webp', import.meta.url).href

export const opmyCaptures: readonly ProjectCapture[] = [
  {
    id: 'home',
    width: 1440,
    height: 4188,
    full: new URL('../assets/projects/opmy/home.webp', import.meta.url).href,
    compact: new URL('../assets/projects/opmy/home-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/opmy/home-thumb.webp', import.meta.url).href,
  },
  {
    id: 'services',
    width: 1440,
    height: 3033,
    full: new URL('../assets/projects/opmy/services.webp', import.meta.url).href,
    compact: new URL('../assets/projects/opmy/services-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/opmy/services-thumb.webp', import.meta.url).href,
  },
  {
    id: 'solar',
    width: 1440,
    height: 5949,
    full: new URL('../assets/projects/opmy/solar.webp', import.meta.url).href,
    compact: new URL('../assets/projects/opmy/solar-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/opmy/solar-thumb.webp', import.meta.url).href,
  },
  {
    id: 'pressure',
    width: 1440,
    height: 6015,
    full: new URL('../assets/projects/opmy/pressure.webp', import.meta.url).href,
    compact: new URL('../assets/projects/opmy/pressure-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/opmy/pressure-thumb.webp', import.meta.url).href,
  },
  {
    id: 'facade',
    width: 1440,
    height: 6856,
    full: new URL('../assets/projects/opmy/facade.webp', import.meta.url).href,
    compact: new URL('../assets/projects/opmy/facade-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/opmy/facade-thumb.webp', import.meta.url).href,
  },
  {
    id: 'maintenance',
    width: 1440,
    height: 5833,
    full: new URL('../assets/projects/opmy/maintenance.webp', import.meta.url).href,
    compact: new URL('../assets/projects/opmy/maintenance-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/opmy/maintenance-thumb.webp', import.meta.url).href,
  },
  {
    id: 'estimates',
    width: 1440,
    height: 900,
    full: new URL('../assets/projects/opmy/estimates.webp', import.meta.url).href,
    compact: new URL('../assets/projects/opmy/estimates-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/opmy/estimates-thumb.webp', import.meta.url).href,
  },
  {
    id: 'contact',
    width: 1440,
    height: 2395,
    full: new URL('../assets/projects/opmy/contact.webp', import.meta.url).href,
    compact: new URL('../assets/projects/opmy/contact-720.webp', import.meta.url).href,
    thumbnail: new URL('../assets/projects/opmy/contact-thumb.webp', import.meta.url).href,
  },
]

export const opmyCover = new URL('../assets/projects/opmy/cover.webp', import.meta.url).href
export const opmyCoverCompact = new URL('../assets/projects/opmy/cover-480.webp', import.meta.url).href
