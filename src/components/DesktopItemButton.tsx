import { useRef, type PointerEvent } from 'react'
import type { AppShortcut, DesktopPosition, WindowOrigin } from '../types'
import { getClampedDesktopPosition } from '../utils/drag'
import './DesktopItemButton.css'

type DragState = {
  pointerId: number
  startX: number
  startY: number
  grabOffset: { x: number; y: number }
  moved: boolean
  lastPosition: DesktopPosition | null
}

type DesktopItemButtonProps = {
  app: AppShortcut
  position: DesktopPosition
  selected: boolean
  onPositionChange: (position: DesktopPosition) => void
  onSelect: () => void
  onOpen: (origin: WindowOrigin) => void
}

export function DesktopItemButton({
  app,
  position,
  selected,
  onPositionChange,
  onSelect,
  onOpen,
}: DesktopItemButtonProps) {
  const Icon = app.icon
  const dragState = useRef<DragState | null>(null)
  const suppressClick = useRef(false)

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return
    const rect = event.currentTarget.getBoundingClientRect()
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      grabOffset: { x: event.clientX - rect.left, y: event.clientY - rect.top },
      moved: false,
      lastPosition: null,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragState.current
    if (!drag || drag.pointerId !== event.pointerId) return

    if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 4) {
      drag.moved = true
      suppressClick.current = true
    }
    if (!drag.moved) return

    const position = getClampedDesktopPosition(
      { x: event.clientX, y: event.clientY },
      drag.grabOffset,
      { width: event.currentTarget.offsetWidth, height: event.currentTarget.offsetHeight },
      { width: window.innerWidth, height: window.innerHeight },
    )
    drag.lastPosition = position
    onPositionChange(position)
  }

  function handlePointerEnd() {
    const drag = dragState.current
    if (drag?.moved) {
      if (drag.lastPosition) {
        console.log(`Desktop item position for ${app.label}:`, {
          x: Number(drag.lastPosition.x.toFixed(3)),
          y: Number(drag.lastPosition.y.toFixed(3)),
        })
      }
      window.setTimeout(() => { suppressClick.current = false }, 0)
    }
    dragState.current = null
  }

  return (
    <button
      className={`desktop-item desktop-item--${app.id}${selected ? ' is-selected' : ''}`}
      type="button"
      style={{ left: `${position.x * 100}%`, top: `${position.y * 100}%` }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClick={() => {
        if (suppressClick.current) return
        onSelect()
      }}
      onDoubleClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        onOpen({ left: rect.left, top: rect.top, width: rect.width, height: rect.height })
      }}
      aria-pressed={selected}
    >
      <span className="desktop-icon">
        {typeof Icon === 'string' ? <img src={Icon} alt="" draggable="false" /> : <Icon />}
      </span>
      <span className="desktop-label">{app.label}</span>
    </button>
  )
}
