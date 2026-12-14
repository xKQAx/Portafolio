export const businesses = ['field', 'retail', 'food'] as const
export const modules = ['orders', 'inventory', 'suppliers', 'stats', 'clients', 'access'] as const
export type SystemModule = typeof modules[number]
export type Business = typeof businesses[number]

export const presets = {
  general: ['orders', 'stats', 'clients', 'access'],
  stock: ['inventory', 'suppliers', 'stats'],
  tasks: ['orders', 'access'],
  procurement: ['inventory', 'suppliers'],
  all: modules,
} as const satisfies Record<string, readonly SystemModule[]>
export type Preset = keyof typeof presets
