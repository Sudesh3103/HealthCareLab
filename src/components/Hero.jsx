import Photo from './Photo.jsx'
import { IMAGES } from '../data.js'
export default function Hero({ crumb, eyebrow, title, sub, children, script, small }) {
  return (
    <section className={'hero ' + (small ? 'hero-sm' : '')}>
      <div className="container hero-grid">
        <div className="hero-text">
          {crumb && <div className="crumb">Home &nbsp;›&nbsp; {crumb}</div>}
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          {title}{sub}{children}
        </div>
        <div className="hero-img">
          <Photo src={IMAGES.hero} className="hero-photo" alt="Scientist using a microscope" />
          <div className="script-note">{script}</div>
        </div>
      </div>
    </section>
  )
}
