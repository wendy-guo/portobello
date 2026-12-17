import { useRef } from 'react'
import type { AppShortcut } from '../types'
import './DockItemButton.css'

type DockItemButtonProps = {
  app: AppShortcut
  onDragStart: (id: string) => void
  onDrop: (targetId: string) => void
  onDragEnd: () => void
  onOpen: () => void
}

export function DockItemButton({ app, onDragStart, onDrop, onDragEnd, onOpen }: DockItemButtonProps) {
  const suppressClick = useRef(false)
  const Icon = app.icon

  return (
    <button
      className="dock-item"
      type="button"
      draggable
      aria-label={app.label}
      data-label={app.label}
      onDragStart={(event) => {
        suppressClick.current = true
        onDragStart(app.id)
        event.dataTransfer.effectAllowed = 'move'
        event.dataTransfer.setData('text/plain', app.id)
      }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault()
        onDrop(app.id)
      }}
      onDragEnd={() => {
        onDragEnd()
        window.setTimeout(() => { suppressClick.current = false }, 0)
      }}
      onClick={() => {
        if (suppressClick.current) return
        if (app.url?.startsWith('mailto:')) {
          window.location.href = app.url
          return
        }
        if (app.url) {
          window.open(app.url, '_blank', 'noopener,noreferrer')
          return
        }
        onOpen()
      }}
    >
      {typeof Icon === 'string' ? <img src={Icon} alt="" draggable="false" /> : <Icon />}
    </button>
  )
}
