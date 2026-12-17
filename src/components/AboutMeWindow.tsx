import { ABOUT_ME_WINDOW_COLORS } from '../constants'
import { Window } from './Window'
import './AboutMeWindow.css'

type AboutMeWindowProps = {
  onClose: () => void
}

export function AboutMeWindow({ onClose }: AboutMeWindowProps) {
  return (
    <div className="about-me-window">
      <Window
        content={<div className="about-me-window__content">hey! i'm wendy.</div>}
        contentColor={ABOUT_ME_WINDOW_COLORS.content}
        topBarColor={ABOUT_ME_WINDOW_COLORS.topBar}
        lowlightColor={ABOUT_ME_WINDOW_COLORS.lowlight}
        highlightColor={ABOUT_ME_WINDOW_COLORS.highlight}
        onClose={onClose}
      />
    </div>
  )
}
