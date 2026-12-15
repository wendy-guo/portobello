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

export function CursorTrail() {
  const [sparks, setSparks] = useState<TrailSpark[]>([])
  const nextId = useRef(0)
  const lastSpawnTime = useRef(0)

  useEffect(() => {
    function addTrailIcon(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return

      const now = performance.now()
      if (now - lastSpawnTime.current < 28) return
      lastSpawnTime.current = now

      const id = nextId.current++
      const spark = SPARKS[id % SPARKS.length]
      setSparks((current) => [
        ...current.slice(-9),
        {
          id,
          x: event.clientX + (Math.random() - 0.5) * 10,
          y: event.clientY + (Math.random() - 0.5) * 10,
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
