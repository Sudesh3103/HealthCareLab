import { Link } from 'react-router-dom'
import {
  ArrowRight, CalendarCheck, Check, Clock3, HeartHandshake,
  Microscope, ShieldCheck, UsersRound,
} from 'lucide-react'
import Icon from '../components/Icon.jsx'
import { SERVICES } from '../data.js'

const serviceValues = [
  [ShieldCheck, 'Quality-minded', 'Careful laboratory processes'],
  [Microscope, 'Modern diagnostics', 'Technology-led testing'],
  [UsersRound, 'Supportive team', 'Here to guide you'],
  [Clock3, 'Clear reporting', 'Results shared with care'],
]

export default function Services() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <img
          className="services-hero-image"
          src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1800&q=85"
          alt=""
          fetchpriority="high"
        />
        <div className="services-hero-overlay" />
        <div className="container services-hero-content">
          <div className="services-hero-copy">
            <span className="services-kicker"><span /> Diagnostics for better-informed care</span>
            <h1>Our <em>Services</em></h1>
            <p>Explore diagnostic testing and health checkups, supported by modern laboratory methods and a team that cares.</p>
            <Link to="/contact" className="btn btn-primary services-hero-button"><CalendarCheck size={16} /> Book a test</Link>
          </div>
          <div className="services-breadcrumb"><Link to="/">Home</Link><span>/</span><b>Services</b></div>
        </div>
      </section>

      <section className="services-categories-section">
        <div className="container">
          <div className="services-section-heading">
            <span className="services-eyebrow">What we offer</span>
            <h2>Diagnostic services for your health</h2>
            <p>Choose a category to explore the testing options available at HealthCare Lab.</p>
          </div>
          <div className="services-categories-grid">
            {SERVICES.map(([title, description, icon], index) => (
              <article
                className="services-category-card"
                key={title}
                style={{ '--services-delay': `${(index % 6) * 70}ms` }}
              >
                <div className="services-card-top">
                  <span className="services-category-icon"><Icon name={icon} size={25} /></span>
                  <span className="services-category-number">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link to="/contact" className="services-card-link">
                  Ask about this service <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-approach-section">
        <div className="container">
          <div className="services-approach-heading">
            <div><span className="services-eyebrow">The HealthCare Lab approach</span><h2>Care you can feel confident about</h2></div>
            <p>We work to make each step—from choosing a test to receiving your report—clear and comfortable.</p>
          </div>
          <div className="services-values-grid">
            {serviceValues.map(([ValueIcon, title, description], index) => (
              <div className="services-value" key={title} style={{ '--services-delay': `${index * 80}ms` }}>
                <span><ValueIcon size={21} /></span>
                <div><b>{title}</b><small>{description}</small></div>
                <Check className="services-value-check" size={15} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container services-cta">
        <div className="services-cta-icon"><HeartHandshake size={26} /></div>
        <div>
          <span>Need help choosing?</span>
          <h2>We’re here to help you find the right next step.</h2>
          <p>Reach out to our team with questions about tests, packages, or booking.</p>
        </div>
        <Link to="/contact" className="btn btn-white">Contact our team <ArrowRight size={15} /></Link>
      </section>
    </div>
  )
}
