import { FACE_BASE_IMAGE, FACE_BOW_IMAGES, FACE_EYE_IMAGES, FACE_HAIR_IMAGES } from '../faceAssets'
import { useFaceSelection } from './FaceSelectionContext'
import './Face.css'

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
      <img className="face__layer face__base" src={FACE_BASE_IMAGE} alt="" draggable="false" />
      <img className="face__layer face__eyes" src={FACE_EYE_IMAGES[selection.eyes]} alt="" draggable="false" />
      <img className="face__layer face__hair" src={FACE_HAIR_IMAGES[selection.hair]} alt="" draggable="false" />
      <img className="face__layer face__bow" src={FACE_BOW_IMAGES[selection.bow]} alt="" draggable="false" />
    </div>
  )
}
