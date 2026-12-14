import type { ReactNode } from 'react'

export function Chip({ selected, onClick, children }: {
  selected: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button className="portfolio-chip" type="button" aria-pressed={selected} onClick={onClick}>
      <span aria-hidden="true">{selected ? '✓' : '+'}</span> {children}
    </button>
  )
}
