import baseImage from '../assets/face/base.png'
import eyesImage from '../assets/face/eyes_1.png'
import hairImage from '../assets/face/hair_1.png'
import bowImage from '../assets/face/bow_1.png'
import './Face.css'

export function Face() {
  return (
    <div className="face" role="img" aria-label="Pixel art face">
      <img className="face__layer face__base" src={baseImage} alt="" draggable="false" />
      <img className="face__layer face__eyes" src={eyesImage} alt="" draggable="false" />
      <img className="face__layer face__hair" src={hairImage} alt="" draggable="false" />
      <img className="face__layer face__bow" src={bowImage} alt="" draggable="false" />
    </div>
  )
}
