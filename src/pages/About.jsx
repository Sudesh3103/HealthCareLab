import { Link } from 'react-router-dom'
import {
  ArrowRight, BadgeCheck, Check, Clock3, Eye, FlaskConical, HeartHandshake,
  Microscope, ShieldCheck, Target, UsersRound,
} from 'lucide-react'

const values = [
  [BadgeCheck, 'Accuracy first', 'Careful processes help us deliver dependable diagnostic results.'],
  [Microscope, 'Modern methods', 'Thoughtful use of laboratory technology supports quality testing.'],
  [HeartHandshake, 'Patient care', 'We aim to make every visit welcoming, respectful, and clear.'],
  [Clock3, 'Timely service', 'A straightforward process helps you get your reports when expected.'],
]

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <img
          className="about-hero-image"
          src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1800&q=85"
          alt=""
          fetchpriority="high"
        />
        <div className="about-hero-overlay" />
        <div className="container about-hero-content">
          <div className="about-hero-copy">
            <span className="about-kicker"><span /> Your partner in diagnostic care</span>
            <h1>About <em>HealthCare Lab</em></h1>
            <p>Reliable diagnostics, thoughtful service, and a commitment to helping our community make more informed decisions about their health.</p>
          </div>
          <div className="about-hero-breadcrumb"><Link to="/">Home</Link><span>/</span><b>About Us</b></div>
        </div>
      </section>

      <section className="about-story-section">
        <div className="container about-story-grid">
          <div className="about-story-visual">
            <img
              src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1100&q=85"
              alt="A modern clinical laboratory prepared for diagnostic testing"
              loading="lazy"
            />
            <div className="about-image-note">
              <span><FlaskConical size={20} /></span>
              <div><b>Science with purpose</b><small>Carefully considered at every step</small></div>
            </div>
            <div className="about-image-decoration" />
          </div>
          <div className="about-story-copy">
            <span className="about-eyebrow">Our story</span>
            <h2>Committed to better health, one result at a time.</h2>
            <p>HealthCare Lab is a diagnostic laboratory serving individuals and healthcare providers in Kolhapur and surrounding communities. We believe good care starts with reliable information and a team that treats every person with respect.</p>
            <p>From routine testing to health checkups, we focus on clear communication, careful laboratory practices, and a smoother experience for every patient.</p>
            <div className="about-purpose-grid">
              <article className="about-purpose">
                <span><Target size={21} /></span>
                <div><h3>Our mission</h3><p>To provide dependable diagnostic services with care, clarity, and attention to quality.</p></div>
              </article>
              <article className="about-purpose">
                <span><Eye size={21} /></span>
                <div><h3>Our vision</h3><p>To be a trusted partner in healthier communities through thoughtful diagnostic care.</p></div>
              </article>
            </div>
            <Link to="/services" className="btn btn-primary about-story-link">Explore our services <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="about-values-section">
        <div className="container">
          <div className="about-values-heading">
            <div>
              <span className="about-eyebrow">What matters to us</span>
              <h2>Care built on trust</h2>
            </div>
            <p>We bring a considered, people-first approach to every part of your diagnostic journey.</p>
          </div>
          <div className="about-values-grid">
            {values.map(([ValueIcon, title, description], index) => (
              <article className="about-value-card" key={title} style={{ '--about-delay': `${index * 90}ms` }}>
                <span className="about-value-icon"><ValueIcon size={22} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <Check className="about-value-check" size={16} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-commitment-section">
        <div className="container about-commitment">
          <div className="about-commitment-mark"><ShieldCheck size={27} /></div>
          <div>
            <span>Our commitment to you</span>
            <h2>Thoughtful care. Clearer answers.</h2>
            <p>Our team is here to help you feel informed and supported throughout your visit.</p>
          </div>
          <Link to="/contact" className="btn btn-white">Talk to our team <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  )
}
