import { useState } from 'react'
import { ABOUT_ME_WINDOW_COLORS } from '../constants'
import { useFaceSelection, type FaceSelection } from './FaceSelectionContext'
import { Window } from './Window'
import type { WindowOrigin } from '../types'
import './MirrorMirrorWindow.css'

type MirrorMirrorWindowProps = {
  origin: WindowOrigin
  onClose: () => void
}

const BOW_OPTIONS: FaceSelection['bow'][] = ['bow_1', 'bow_2', 'bow_3']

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
          {BOW_OPTIONS.map((bow, index) => (
            <button
              key={bow}
              className="mirror-mirror-window__bow-button"
              type="button"
              aria-pressed={draftBow === bow}
              onClick={() => setDraftBow(bow)}
            >
              bow {index + 1}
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
