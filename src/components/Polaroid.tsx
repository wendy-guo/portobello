import { Face } from './Face'
import './Polaroid.css'

export function Polaroid() {
  return (
    <div className="polaroid" aria-hidden="true">
      <div className="polaroid__image">
        <Face />
      </div>
    </div>
  )
}
