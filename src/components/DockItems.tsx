import { useRef, useState } from 'react'
import { DOCK_APPS } from '../constants'
import { swapItemsById } from '../utils/drag'
import { DockItemButton } from './DockItemButton'
import './DockItems.css'

export function DockItems() {
  const [apps, setApps] = useState(() => [...DOCK_APPS])
  const draggedAppId = useRef<string | null>(null)

  function handleDrop(targetId: string) {
    const sourceId = draggedAppId.current
    if (!sourceId) return
    setApps((current) => swapItemsById(current, sourceId, targetId))
  }

  return (
    <nav className="dock" aria-label="Apps">
      {apps.map((app) => (
        <DockItemButton
          key={app.id}
          app={app}
          onDragStart={(id) => { draggedAppId.current = id }}
          onDrop={handleDrop}
          onDragEnd={() => { draggedAppId.current = null }}
          onOpen={() => console.log(`Open ${app.label}`)}
        />
      ))}
    </nav>
  )
}
