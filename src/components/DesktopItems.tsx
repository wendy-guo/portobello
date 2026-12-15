import { useState } from 'react'
import { DESKTOP_ITEMS, INITIAL_DESKTOP_POSITIONS } from '../constants'
import type { DesktopPosition } from '../types'
import type { AppShortcut } from '../types'
import { DesktopItemButton } from './DesktopItemButton'
import './DesktopItems.css'

type DesktopItemsProps = {
  onOpenApp: (app: AppShortcut) => void
}

export function DesktopItems({ onOpenApp }: DesktopItemsProps) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [positions, setPositions] = useState({ ...INITIAL_DESKTOP_POSITIONS })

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
          onOpen={() => onOpenApp(app)}
        />
      ))}
    </section>
  )
}
