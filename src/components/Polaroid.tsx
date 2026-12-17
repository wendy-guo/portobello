import aboutMeIcon from '../assets/about me.png'
import './Polaroid.css'

export function Polaroid() {
  return (
    <div className="polaroid" aria-hidden="true">
      <div className="polaroid__image">
        <img src={aboutMeIcon} alt="" />
      </div>
    </div>
  )
}
