import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import './Window.css'

type DragState = {
  pointerId: number
  startX: number
  startY: number
  startLeft: number
  startTop: number
}

type WindowProps = {
  content: ReactNode
  highlightColor: string
  lowlightColor: string
  topBarColor: string
  contentColor: string
  onClose?: () => void
}

export function Window({
  content,
  highlightColor,
  lowlightColor,
  topBarColor,
  contentColor,
  onClose,
}: WindowProps) {
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null)
  const dragState = useRef<DragState | null>(null)
  const colors = {
    '--window-highlight': highlightColor,
    '--window-lowlight': lowlightColor,
  } as CSSProperties

  function handleTopBarPointerDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 || (event.target instanceof Element && event.target.closest('.window__close'))) return

    const windowElement = event.currentTarget.parentElement
    if (!windowElement) return
    const rect = windowElement.getBoundingClientRect()
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startLeft: rect.left,
      startTop: rect.top,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handleTopBarPointerMove(event: PointerEvent<HTMLElement>) {
    const drag = dragState.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const windowElement = event.currentTarget.parentElement
    if (!windowElement) return
    const maxLeft = Math.max(0, globalThis.window.innerWidth - windowElement.offsetWidth)
    const maxTop = Math.max(0, globalThis.window.innerHeight - windowElement.offsetHeight)
    setPosition({
      left: Math.max(0, Math.min(maxLeft, drag.startLeft + event.clientX - drag.startX)),
      top: Math.max(0, Math.min(maxTop, drag.startTop + event.clientY - drag.startY)),
    })
  }

  function handleTopBarPointerEnd() {
    dragState.current = null
  }

  const placement: CSSProperties = position
    ? { left: position.left, top: position.top, transform: 'none' }
    : {}

  return (
    <section className="window" style={{ ...colors, ...placement }}>
      <header
        className="window__top-bar"
        style={{ backgroundColor: topBarColor }}
        onPointerDown={handleTopBarPointerDown}
        onPointerMove={handleTopBarPointerMove}
        onPointerUp={handleTopBarPointerEnd}
        onPointerCancel={handleTopBarPointerEnd}
      >
        <button
          className="window__close"
          type="button"
          aria-label="Close window"
          onClick={onClose}
        >
          ×
        </button>
      </header>
      <div className="window__content" style={{ backgroundColor: contentColor }}>
        {content}
      </div>
    </section>
  )
}
