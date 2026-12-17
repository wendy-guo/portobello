import baseImage from '../assets/face/base.png'
import eyesOneImage from '../assets/face/eyes_1.png'
import hairOneImage from '../assets/face/hair_1.png'
import bowOneImage from '../assets/face/bow_1.png'
import bowTwoImage from '../assets/face/bow_2.png'
import bowThreeImage from '../assets/face/bow_3.png'
import { useFaceSelection } from './FaceSelectionContext'
import './Face.css'

const FACE_ASSETS = {
  eyes: { eyes_1: eyesOneImage },
  hair: { hair_1: hairOneImage },
  bow: { bow_1: bowOneImage, bow_2: bowTwoImage, bow_3: bowThreeImage },
}

export function Face() {
  const { selection } = useFaceSelection()

  return (
    <div
      className="face"
      role="img"
      aria-label="wendy's avatar"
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
