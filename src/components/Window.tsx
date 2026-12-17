import type { CSSProperties, ReactNode } from 'react'
import './Window.css'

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
  const colors = {
    '--window-highlight': highlightColor,
    '--window-lowlight': lowlightColor,
  } as CSSProperties

  return (
    <section className="window" style={colors}>
      <header className="window__top-bar" style={{ backgroundColor: topBarColor }}>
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
