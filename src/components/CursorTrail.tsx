import { useEffect, useRef, useState } from 'react'
import githubIcon from '../assets/github.png'
import './CursorTrail.css'

type TrailIcon = {
  id: number
  x: number
  y: number
  size: number
}

const ICON_SIZES = [6, 9, 7, 11, 8, 5, 10, 7, 12, 6]

export function CursorTrail() {
  const [icons, setIcons] = useState<TrailIcon[]>([])
  const nextId = useRef(0)
  const lastSpawnTime = useRef(0)

  useEffect(() => {
    function addTrailIcon(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return

      const now = performance.now()
      if (now - lastSpawnTime.current < 28) return
      lastSpawnTime.current = now

      const id = nextId.current++
      setIcons((current) => [
        ...current.slice(-9),
        {
          id,
          x: event.clientX,
          y: event.clientY,
          size: ICON_SIZES[id % ICON_SIZES.length],
        },
      ])
    }

    window.addEventListener('pointermove', addTrailIcon)
    return () => window.removeEventListener('pointermove', addTrailIcon)
  }, [])

  return (
    <div className="cursor-trail" aria-hidden="true">
      {icons.map((icon) => (
        <img
          key={icon.id}
          className="cursor-trail__icon"
          src={githubIcon}
          alt=""
          draggable="false"
          style={{ left: icon.x, top: icon.y, width: icon.size, height: icon.size }}
        />
      ))}
    </div>
  )
}
