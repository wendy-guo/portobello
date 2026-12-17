import { ABOUT_ME_WINDOW_COLORS } from '../constants'
import { Polaroid } from './Polaroid'
import { Window } from './Window'
import type { WindowOrigin } from '../types'
import './AboutMeWindow.css'

type AboutMeWindowProps = {
  origin: WindowOrigin
  zIndex: number
  onActivate: () => void
  onClose: () => void
}

export function AboutMeWindow({ origin, zIndex, onActivate, onClose }: AboutMeWindowProps) {
  return (
    <Window
      content={
        <div className="about-me-window__content">
          <Polaroid />
          <p>hey! i'm wendy.</p>
        </div>
      }
      contentColor={ABOUT_ME_WINDOW_COLORS.content}
      topBarColor={ABOUT_ME_WINDOW_COLORS.topBar}
      lowlightColor={ABOUT_ME_WINDOW_COLORS.lowlight}
      highlightColor={ABOUT_ME_WINDOW_COLORS.highlight}
      origin={origin}
      zIndex={zIndex}
      onActivate={onActivate}
      onClose={onClose}
    />
  )
}
