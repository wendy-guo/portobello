import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import type { WindowOrigin } from '../types'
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
  origin: WindowOrigin
  closeRequested?: boolean
  onClose?: () => void
}

export function Window({
  content,
  highlightColor,
  lowlightColor,
  topBarColor,
  contentColor,
  origin,
  closeRequested = false,
  onClose,
}: WindowProps) {
  const [phase, setPhase] = useState<'opening' | 'open' | 'closing'>('opening')
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null)
  const windowRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<number | null>(null)
  const closeStarted = useRef(false)
  const dragState = useRef<DragState | null>(null)
  const colors = {
    '--window-highlight': highlightColor,
    '--window-lowlight': lowlightColor,
  } as CSSProperties

  function setTransformOriginToIcon() {
    const element = windowRef.current
    if (!element) return
    const layoutLeft = position?.left ?? (globalThis.window.innerWidth - element.offsetWidth) / 2
    const layoutTop = position?.top ?? (globalThis.window.innerHeight - element.offsetHeight) / 2
    element.style.setProperty('--window-origin-x', `${origin.left + origin.width / 2 - layoutLeft}px`)
    element.style.setProperty('--window-origin-y', `${origin.top + origin.height / 2 - layoutTop}px`)
  }

  useLayoutEffect(() => {
    setTransformOriginToIcon()
    const frame = requestAnimationFrame(() => setPhase('open'))
    return () => cancelAnimationFrame(frame)
  }, [])

  function handleClose() {
    if (closeStarted.current) return
    closeStarted.current = true
    setTransformOriginToIcon()
    setPhase('closing')
    closeTimer.current = globalThis.window.setTimeout(() => onClose?.(), 240)
  }

  useEffect(() => {
    if (closeRequested) handleClose()
  }, [closeRequested])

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
    ? { left: position.left, top: position.top, transform: 'translate(0, 0) scale(var(--window-scale))' }
    : {}

  return (
    <section ref={windowRef} className={`window window--${phase}`} style={{ ...colors, ...placement }}>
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
          onClick={handleClose}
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
