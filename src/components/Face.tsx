import { useState } from 'react'
import baseImage from '../assets/face/base.png'
import eyesOneImage from '../assets/face/eyes_1.png'
import hairOneImage from '../assets/face/hair_1.png'
import bowOneImage from '../assets/face/bow_1.png'
import './Face.css'

const FACE_ASSETS = {
  eyes: { eyes_1: eyesOneImage },
  hair: { hair_1: hairOneImage },
  bow: { bow_1: bowOneImage },
}

type FaceSelection = {
  eyes: keyof typeof FACE_ASSETS.eyes
  hair: keyof typeof FACE_ASSETS.hair
  bow: keyof typeof FACE_ASSETS.bow
}

const INITIAL_FACE_SELECTION: FaceSelection = {
  eyes: 'eyes_1',
  hair: 'hair_1',
  bow: 'bow_1',
}

export function Face() {
  const [selection] = useState(INITIAL_FACE_SELECTION)

  return (
    <div
      className="face"
      role="img"
      aria-label="Pixel art face"
      data-eyes={selection.eyes}
      data-hair={selection.hair}
      data-bow={selection.bow}
    >
      <img className="face__layer face__base" src={baseImage} alt="" draggable="false" />
      <img className="face__layer face__eyes" src={FACE_ASSETS.eyes[selection.eyes]} alt="" draggable="false" />
      <img className="face__layer face__hair" src={FACE_ASSETS.hair[selection.hair]} alt="" draggable="false" />
      <img className="face__layer face__bow" src={FACE_ASSETS.bow[selection.bow]} alt="" draggable="false" />
    </div>
  )
}
