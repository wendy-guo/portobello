import baseImage from '../assets/base.png'
import eyesImage from '../assets/eyes.png'
import hairImage from '../assets/hair.png'
import bowImage from '../assets/bow.png'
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
