import type { ReactNode } from 'react'
import dots from '../../assets/figma/Puntos.svg'

export function PreviewChrome({ children, label, detail }: {
  children: ReactNode
  label: string
  detail?: string
}) {
  return (
    <div className="preview-window">
      <div className="preview-chrome">
        <img src={dots} alt="" width={34} height={8} />
        <span>{label}</span>
        {detail && <small>{detail}</small>}
      </div>
      {children}
    </div>
  )
}
