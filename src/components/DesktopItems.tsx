import { useEffect, useState } from 'react'
import { DESKTOP_ITEMS, INITIAL_DESKTOP_POSITIONS } from '../constants'
import type { DesktopPosition, WindowOrigin } from '../types'
import type { AppShortcut } from '../types'
import { DesktopItemButton } from './DesktopItemButton'
import './DesktopItems.css'

type DesktopItemsProps = {
  onOpenApp: (app: AppShortcut, origin: WindowOrigin) => void
}

export function DesktopItems({ onOpenApp }: DesktopItemsProps) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [positions, setPositions] = useState({ ...INITIAL_DESKTOP_POSITIONS })

  useEffect(() => {
    function clearSelectionOutsideItems(event: PointerEvent) {
      if (event.target instanceof Element && event.target.closest('.desktop-item')) return
      setSelectedItem(null)
    }

    document.addEventListener('pointerdown', clearSelectionOutsideItems)
    return () => document.removeEventListener('pointerdown', clearSelectionOutsideItems)
  }, [])

  return (
    <section className="desktop-items" aria-label="Desktop items">
      {DESKTOP_ITEMS.map((app) => (
        <DesktopItemButton
          key={app.id}
          app={app}
          position={positions[app.id]}
          selected={selectedItem === app.id}
          onPositionChange={(position: DesktopPosition) => {
            setPositions((current) => ({ ...current, [app.id]: position }))
          }}
          onSelect={() => {
            setSelectedItem(app.id)
            console.log(`Selected ${app.label}`)
          }}
          onOpen={(origin) => onOpenApp(app, origin)}
        />
      ))}
    </section>
  )
}
