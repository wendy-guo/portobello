import { useState } from 'react'
import bowOneImage from '../assets/face/bow_1.png'
import bowTwoImage from '../assets/face/bow_2.png'
import bowThreeImage from '../assets/face/bow_3.png'
import bowFourImage from '../assets/face/bow_4.png'
import bowFiveImage from '../assets/face/bow_5.png'
import bowSixImage from '../assets/face/bow_6.png'
import bowSevenImage from '../assets/face/bow_7.png'
import hairOneImage from '../assets/face/hair_1.png'
import hairTwoImage from '../assets/face/hair_2.png'
import hairThreeImage from '../assets/face/hair_3.png'
import hairFourImage from '../assets/face/hair_4.png'
import hairFiveImage from '../assets/face/hair_5.png'
import hairSixImage from '../assets/face/hair_6.png'
import hairSevenImage from '../assets/face/hair_7.png'
import { ABOUT_ME_WINDOW_COLORS } from '../constants'
import { useFaceSelection, type FaceSelection } from './FaceSelectionContext'
import { Window } from './Window'
import type { WindowOrigin } from '../types'
import './MirrorMirrorWindow.css'

type MirrorMirrorWindowProps = {
  origin: WindowOrigin
  zIndex: number
  onActivate: () => void
  onClose: () => void
}

type ImageOption<T extends string> = {
  id: T
  image: string
}

const BOW_OPTIONS: ImageOption<FaceSelection['bow']>[] = [
  { id: 'bow_1', image: bowOneImage },
  { id: 'bow_2', image: bowTwoImage },
  { id: 'bow_3', image: bowThreeImage },
  { id: 'bow_4', image: bowFourImage },
  { id: 'bow_5', image: bowFiveImage },
  { id: 'bow_6', image: bowSixImage },
  { id: 'bow_7', image: bowSevenImage },
]

const HAIR_OPTIONS: ImageOption<FaceSelection['hair']>[] = [
  { id: 'hair_1', image: hairOneImage },
  { id: 'hair_2', image: hairTwoImage },
  { id: 'hair_3', image: hairThreeImage },
  { id: 'hair_4', image: hairFourImage },
  { id: 'hair_5', image: hairFiveImage },
  { id: 'hair_6', image: hairSixImage },
  { id: 'hair_7', image: hairSevenImage },
]

function ImageOptions<T extends string>({
  options,
  selected,
  category,
  onSelect,
}: {
  options: ImageOption<T>[]
  selected: T
  category: string
  onSelect: (id: T) => void
}) {
  return options.map(({ id, image }, index) => (
    <button
      key={id}
      className="mirror-mirror-window__option-button"
      type="button"
      aria-label={`${category} ${index + 1}`}
      aria-pressed={selected === id}
      onClick={() => onSelect(id)}
    >
      <span className="mirror-mirror-window__option-image">
        <img src={image} alt="" draggable="false" />
      </span>
    </button>
  ))
}

export function MirrorMirrorWindow({ origin, zIndex, onActivate, onClose }: MirrorMirrorWindowProps) {
  const { selection, setSelection } = useFaceSelection()
  const [activeTab, setActiveTab] = useState<'bow' | 'hair'>('bow')
  const [draftBow, setDraftBow] = useState(selection.bow)
  const [draftHair, setDraftHair] = useState(selection.hair)
  const [closeRequested, setCloseRequested] = useState(false)

  function applySelection() {
    setSelection((current) => ({ ...current, bow: draftBow, hair: draftHair }))
    setCloseRequested(true)
  }

  return (
    <Window
      content={(
        <div className="mirror-mirror-window__content">
          {activeTab === 'bow' ? (
            <ImageOptions options={BOW_OPTIONS} selected={draftBow} category="Bow" onSelect={setDraftBow} />
          ) : (
            <ImageOptions options={HAIR_OPTIONS} selected={draftHair} category="Hair" onSelect={setDraftHair} />
          )}
          <button
            className="mirror-mirror-window__okay-button"
            type="button"
            onClick={applySelection}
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
      zIndex={zIndex}
      onActivate={onActivate}
      closeRequested={closeRequested}
      tabs={[
        { id: 'bow', label: 'bow' },
        { id: 'hair', label: 'hair' },
      ]}
      activeTab={activeTab}
      onTabChange={(tabId) => {
        if (tabId === 'bow' || tabId === 'hair') setActiveTab(tabId)
      }}
      onClose={onClose}
    />
  )
}
