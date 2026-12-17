import { ABOUT_ME_WINDOW_COLORS } from '../constants'
import { Polaroid } from './Polaroid'
import { Window } from './Window'
import './AboutMeWindow.css'

type AboutMeWindowProps = {
  onClose: () => void
}

export function AboutMeWindow({ onClose }: AboutMeWindowProps) {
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
      onClose={onClose}
    />
  )
}
