import { useEffect, useRef } from 'react'

const frameInterval = 1000 / 30

export function MotionBackdrop({ moving }: { moving: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const phase = useRef(0)

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const surface = element
    const pen = context
    let width = 0
    let height = 0
    let columns = 0
    let rows = 0
    let mesh = new Float32Array()
    let positions = new Float32Array()
    let frame = 0
    let lastFrame = 0
    let lastPaint = 0

    function draw(time: number) {
      const sine = Math.sin(time)
      const cosine = Math.cos(time)
      for (let index = 0; index < mesh.length; index += 4) {
        const baseSine = mesh[index + 2]
        const baseCosine = mesh[index + 3]
        positions[index / 2] = mesh[index] + (baseCosine * cosine + baseSine * sine) * 4
        positions[index / 2 + 1] = mesh[index + 1] + (baseSine * cosine - baseCosine * sine) * 8
      }

      pen.clearRect(0, 0, width, height)
      pen.lineWidth = 1
      pen.strokeStyle = '#619ad145'
      pen.beginPath()
      for (let row = 0; row < rows; row++) {
        const start = row * columns * 2
        pen.moveTo(positions[start], positions[start + 1])
        for (let offset = 2; offset < columns * 2; offset += 2) {
          pen.lineTo(positions[start + offset], positions[start + offset + 1])
        }
      }
      for (let column = 0; column < columns; column++) {
        const start = column * 2
        pen.moveTo(positions[start], positions[start + 1])
        for (let row = 1; row < rows; row++) {
          const point = start + row * columns * 2
          pen.lineTo(positions[point], positions[point + 1])
        }
      }
      pen.stroke()

      pen.fillStyle = '#a7cdf959'
      pen.beginPath()
      for (let row = 1; row < rows; row += 3) {
        for (let column = 1; column < columns; column += 3) {
          const point = (row * columns + column) * 2
          const x = positions[point]
          const y = positions[point + 1]
          pen.moveTo(x + 1.5, y)
          pen.arc(x, y, 1.5, 0, Math.PI * 2)
        }
      }
      pen.fill()
    }

    function resize() {
      width = surface.clientWidth
      height = surface.clientHeight
      if (!width || !height) return
      const density = Math.min(window.devicePixelRatio || 1, 1.25, Math.sqrt(2_300_000 / (width * height)))
      surface.width = Math.round(width * density)
      surface.height = Math.round(height * density)
      pen.setTransform(density, 0, 0, density, 0, 0)
      const spacing = Math.max(40, Math.min(64, width / 24))
      columns = Math.ceil(width / spacing) + 3
      rows = Math.ceil(height / spacing) + 3
      mesh = new Float32Array(columns * rows * 4)
      positions = new Float32Array(columns * rows * 2)
      // The spatial part of the wave changes only when the grid is rebuilt.
      for (let point = 0; point < columns * rows; point++) {
        const index = point * 4
        const x = (point % columns - 1) * spacing
        const y = (Math.floor(point / columns) - 1) * spacing
        const crest = x * .0075 + y * .0055
        mesh[index] = x
        mesh[index + 1] = y
        mesh[index + 2] = Math.sin(crest)
        mesh[index + 3] = Math.cos(crest)
      }
      draw(phase.current)
    }

    function tick(now: number) {
      if (!lastFrame) lastFrame = lastPaint = now
      phase.current = (phase.current + Math.min(now - lastFrame, 75) * .00051) % (Math.PI * 2)
      lastFrame = now
      const elapsed = now - lastPaint
      if (elapsed >= frameInterval) {
        lastPaint = now - (elapsed % frameInterval)
        draw(phase.current)
      }
      frame = window.requestAnimationFrame(tick)
    }

    function updateLoop() {
      window.cancelAnimationFrame(frame)
      lastFrame = 0
      if (moving && !document.hidden) frame = window.requestAnimationFrame(tick)
    }

    resize()
    updateLoop()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', updateLoop)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', updateLoop)
    }
  }, [moving])

  return (
    <div className="portfolio-atmosphere" aria-hidden="true" data-moving={moving}>
      <canvas ref={canvas} className="portfolio-mesh" />
    </div>
  )
}
