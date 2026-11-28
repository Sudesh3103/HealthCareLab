import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Icon from './Icon.jsx'

const packageImages = {
  HeartPulse: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80',
  Stethoscope: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=80',
  Droplet: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=700&q=80',
  UserRound: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
  ShieldPlus: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=700&q=80',
}

const inr = amount => '₹ ' + amount.toLocaleString('en-IN')

export default function PackageCard({ p, index = 0, delay = 0 }) {
  return (
    <article
      className="package-product-card"
      style={{ '--package-delay': `${delay * 65}ms` }}
    >
      <div className={`package-product-image package-image-${index % 4}`}>
        <img src={packageImages[p.icon]} alt="" loading="lazy" />
        <span className="package-product-icon"><Icon name={p.icon} size={22} /></span>
        {p.popular && <span className="package-product-badge">Popular choice</span>}
      </div>
      <div className="package-product-content">
        <span className="package-product-type">{index === 0 ? 'Essential checkup' : index === 1 ? 'Comprehensive care' : 'Health package'}</span>
        <h3>{p.name}</h3>
        <p className="package-product-description">{p.desc}</p>
        <ul className="package-product-includes">
          {p.tests.slice(0, 3).map(test => (
            <li key={test}><Check size={13} /> {test}</li>
          ))}
          {p.tests.length > 3 && <li className="package-more-includes">+ additional tests included</li>}
        </ul>
        <div className="package-product-price">
          <div><strong>{inr(p.price)}</strong><s>{inr(p.old)}</s></div>
          <span>{p.off}% off</span>
        </div>
        <Link to="/contact" className="btn btn-primary package-book-button">Book this package <ArrowRight size={14} /></Link>
      </div>
    </article>
  )
}
