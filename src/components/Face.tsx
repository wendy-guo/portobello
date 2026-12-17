import baseImage from '../assets/face/base.png'
import eyesOneImage from '../assets/face/eyes_1.png'
import eyesTwoImage from '../assets/face/eyes_2.png'
import eyesThreeImage from '../assets/face/eyes_3.png'
import eyesFourImage from '../assets/face/eyes_4.png'
import eyesFiveImage from '../assets/face/eyes_5.png'
import hairOneImage from '../assets/face/hair_1.png'
import hairTwoImage from '../assets/face/hair_2.png'
import hairThreeImage from '../assets/face/hair_3.png'
import hairFourImage from '../assets/face/hair_4.png'
import hairFiveImage from '../assets/face/hair_5.png'
import hairSixImage from '../assets/face/hair_6.png'
import hairSevenImage from '../assets/face/hair_7.png'
import bowOneImage from '../assets/face/bow_1.png'
import bowTwoImage from '../assets/face/bow_2.png'
import bowThreeImage from '../assets/face/bow_3.png'
import bowFourImage from '../assets/face/bow_4.png'
import bowFiveImage from '../assets/face/bow_5.png'
import bowSixImage from '../assets/face/bow_6.png'
import bowSevenImage from '../assets/face/bow_7.png'
import { useFaceSelection } from './FaceSelectionContext'
import './Face.css'

const FACE_ASSETS = {
  eyes: {
    eyes_1: eyesOneImage,
    eyes_2: eyesTwoImage,
    eyes_3: eyesThreeImage,
    eyes_4: eyesFourImage,
    eyes_5: eyesFiveImage,
  },
  hair: {
    hair_1: hairOneImage,
    hair_2: hairTwoImage,
    hair_3: hairThreeImage,
    hair_4: hairFourImage,
    hair_5: hairFiveImage,
    hair_6: hairSixImage,
    hair_7: hairSevenImage,
  },
  bow: {
    bow_1: bowOneImage,
    bow_2: bowTwoImage,
    bow_3: bowThreeImage,
    bow_4: bowFourImage,
    bow_5: bowFiveImage,
    bow_6: bowSixImage,
    bow_7: bowSevenImage,
  },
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
