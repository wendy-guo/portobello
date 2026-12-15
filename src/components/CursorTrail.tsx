import { useEffect, useRef, useState } from 'react'
import mediumBabyPink from '../assets/mouse/med spark baby pink.png'
import mediumDarkPink from '../assets/mouse/med spark dark pink.png'
import mediumPink from '../assets/mouse/med spark med pink.png'
import smallBabyPink from '../assets/mouse/smol spark baby pink.png'
import smallDarkPink from '../assets/mouse/smol spark dark pink.png'
import smallPink from '../assets/mouse/smol spark med pink.png'
import './CursorTrail.css'

type TrailSpark = {
  id: number
  x: number
  y: number
  src: string
  width: number
  height: number
}

const SPARKS = [
  { src: smallBabyPink, width: 3, height: 3 },
  { src: mediumDarkPink, width: 5, height: 6 },
  { src: smallPink, width: 3, height: 3 },
  { src: mediumBabyPink, width: 5, height: 6 },
  { src: smallDarkPink, width: 3, height: 3 },
  { src: mediumPink, width: 5, height: 6 },
]
const MAX_TRAIL_SPARKS = 20
const TRAIL_DISTANCE = 14
const TRAIL_SPREAD = 18

export function CursorTrail() {
  const [sparks, setSparks] = useState<TrailSpark[]>([])
  const nextId = useRef(0)
  const lastSpawnTime = useRef(0)
  const lastPointerPosition = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    function addTrailIcon(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return

      const previousPosition = lastPointerPosition.current
      const dx = previousPosition ? event.clientX - previousPosition.x : 0
      const dy = previousPosition ? event.clientY - previousPosition.y : 0
      const distance = Math.hypot(dx, dy)
      lastPointerPosition.current = { x: event.clientX, y: event.clientY }

      const now = performance.now()
      if (now - lastSpawnTime.current < 28) return
      lastSpawnTime.current = now

      const id = nextId.current++
      const spark = SPARKS[id % SPARKS.length]
      const offsetX = distance > 0 ? (dx / distance) * TRAIL_DISTANCE : 0
      const offsetY = distance > 0 ? (dy / distance) * TRAIL_DISTANCE : 0
      setSparks((current) => [
        ...current.slice(-(MAX_TRAIL_SPARKS - 1)),
        {
          id,
          x: event.clientX - offsetX + (Math.random() - 0.5) * TRAIL_SPREAD,
          y: event.clientY - offsetY + (Math.random() - 0.5) * TRAIL_SPREAD,
          ...spark,
        },
      ])
    }

    window.addEventListener('pointermove', addTrailIcon)
    return () => window.removeEventListener('pointermove', addTrailIcon)
  }, [])

  return (
    <div className="cursor-trail" aria-hidden="true">
      {sparks.map((spark) => (
        <img
          key={spark.id}
          className="cursor-trail__spark"
          src={spark.src}
          alt=""
          draggable="false"
          style={{ left: spark.x, top: spark.y, width: spark.width, height: spark.height }}
        />
      ))}
    </div>
  )
}
