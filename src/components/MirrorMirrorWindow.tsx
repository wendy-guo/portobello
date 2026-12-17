import { useState } from 'react'
import bowOneImage from '../assets/face/bow_1.png'
import bowTwoImage from '../assets/face/bow_2.png'
import bowThreeImage from '../assets/face/bow_3.png'
import { ABOUT_ME_WINDOW_COLORS } from '../constants'
import { useFaceSelection, type FaceSelection } from './FaceSelectionContext'
import { Window } from './Window'
import type { WindowOrigin } from '../types'
import './MirrorMirrorWindow.css'

type MirrorMirrorWindowProps = {
  origin: WindowOrigin
  onClose: () => void
}

const BOW_OPTIONS: { id: FaceSelection['bow']; image: string }[] = [
  { id: 'bow_1', image: bowOneImage },
  { id: 'bow_2', image: bowTwoImage },
  { id: 'bow_3', image: bowThreeImage },
]

export function MirrorMirrorWindow({ origin, onClose }: MirrorMirrorWindowProps) {
  const { selection, setSelection } = useFaceSelection()
  const [draftBow, setDraftBow] = useState(selection.bow)
  const [closeRequested, setCloseRequested] = useState(false)

  function applyBowSelection() {
    setSelection((current) => ({ ...current, bow: draftBow }))
    setCloseRequested(true)
  }

  return (
    <Window
      content={(
        <div className="mirror-mirror-window__content">
          {BOW_OPTIONS.map(({ id, image }, index) => (
            <button
              key={id}
              className="mirror-mirror-window__bow-button"
              type="button"
              aria-label={`Bow ${index + 1}`}
              aria-pressed={draftBow === id}
              onClick={() => setDraftBow(id)}
            >
              <span className="mirror-mirror-window__bow-image">
                <img src={image} alt="" draggable="false" />
              </span>
            </button>
          ))}
          <button
            className="mirror-mirror-window__okay-button"
            type="button"
            onClick={applyBowSelection}
          >
            okay
          </button>
        </div>
      )}
      contentColor={ABOUT_ME_WINDOW_COLORS.content}
      topBarColor={ABOUT_ME_WINDOW_COLORS.topBar}
      lowlightColor={ABOUT_ME_WINDOW_COLORS.lowlight}
      highlightColor={ABOUT_ME_WINDOW_COLORS.highlight}
      origin={origin}
      closeRequested={closeRequested}
      onClose={onClose}
    />
  )
}
