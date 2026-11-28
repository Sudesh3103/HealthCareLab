import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, BadgeCheck, CalendarCheck, Check, ChevronRight,
  Clock3, FlaskConical, HeartPulse, Microscope, ShieldCheck, TestTube2,
  UsersRound,
} from 'lucide-react'
import { PACKAGES, SERVICES } from '../data.js'
import Icon from '../components/Icon.jsx'

const careFeatures = [
  [ShieldCheck, 'Care at every step', 'From your first question to understanding your results.'],
  [Microscope, 'Modern diagnostics', 'Thoughtful testing supported by up-to-date lab technology.'],
  [Clock3, 'Reports without the wait', 'A straightforward process with timely report delivery.'],
  [UsersRound, 'People who listen', 'Friendly support to help you feel comfortable and informed.'],
]

const steps = [
  ['01', 'Choose your tests', 'Explore individual tests or find a health package that suits you.', CalendarCheck],
  ['02', 'Visit the lab', 'Book ahead and our team will guide you through sample collection.', TestTube2],
  ['03', 'Get your report', 'Receive your results and next steps, clearly and conveniently.', BadgeCheck],
]

export default function Home() {
  const packageTrack = useRef(null)
  const serviceTrack = useRef(null)

  const slide = (track, direction) => {
    if (!track.current) return
    track.current.scrollBy({
      left: direction * track.current.clientWidth * 0.82,
      behavior: 'smooth',
    })
  }

  return (
    <div className="home-page">
      <section className="home-hero">
        <img
          className="home-hero-image"
          src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1800&q=85"
          alt="Medical laboratory professional working with diagnostic equipment"
          fetchpriority="high"
        />
        <div className="home-hero-shade" />
        <div className="container home-hero-content">
          <div className="home-hero-copy">
            <span className="home-kicker"><BadgeCheck size={16} /> Diagnostic care, made clearer</span>
            <h1>Better answers<br />for a <em>healthier</em> you.</h1>
            <p>Reliable diagnostic testing, thoughtful guidance, and care that keeps your health moving forward.</p>
            <div className="row gap home-hero-actions">
              <Link to="/contact" className="btn btn-primary"><CalendarCheck size={17} /> Book an appointment</Link>
              <Link to="/services" className="home-text-link">Explore our services <ArrowRight size={16} /></Link>
            </div>
            <div className="home-hero-points">
              <span><Check size={15} /> Clear, easy-to-read reports</span>
              <span><Check size={15} /> Support from our lab team</span>
            </div>
          </div>
          <div className="home-hero-note">
            <span className="home-note-icon"><HeartPulse size={22} /></span>
            <div><b>Care that starts with clarity</b><span>Testing for every stage of life</span></div>
          </div>
        </div>
        <div className="home-hero-orb" />
      </section>

      <section className="home-trust-strip" aria-label="Our approach">
        <div className="container home-trust-grid">
          <div><ShieldCheck /><span><b>Quality-minded</b><small>Careful at every step</small></span></div>
          <div><Microscope /><span><b>Modern testing</b><small>Technology-led diagnostics</small></span></div>
          <div><UsersRound /><span><b>People-first</b><small>Here to answer your questions</small></span></div>
          <div><Clock3 /><span><b>Convenient care</b><small>Simple booking and reporting</small></span></div>
        </div>
      </section>

      <section className="home-section home-services">
        <div className="container">
          <div className="home-section-head">
            <div>
              <span className="home-eyebrow">Explore our services</span>
              <h2>Testing for your health needs</h2>
              <p>From routine screening to specialist diagnostics, find the care you need.</p>
            </div>
            <Link to="/services" className="home-text-link">All services <ArrowRight size={16} /></Link>
          </div>
          <div className="home-slider-wrap">
            <div className="home-slider home-service-slider" ref={serviceTrack}>
              {SERVICES.map(([name, description, icon]) => {
                return (
                  <Link to="/services" className="home-service-card" key={name}>
                    <span className="home-service-icon"><Icon name={icon} size={22} /></span>
                    <span className="home-service-title">{name}</span>
                    <span className="home-service-description">{description}</span>
                    <span className="home-card-arrow"><ChevronRight size={17} /></span>
                  </Link>
                )
              })}
            </div>
            <div className="home-slider-controls">
              <button type="button" onClick={() => slide(serviceTrack, -1)} aria-label="Scroll services left"><ArrowLeft size={17} /></button>
              <button type="button" onClick={() => slide(serviceTrack, 1)} aria-label="Scroll services right"><ArrowRight size={17} /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-packages">
        <div className="container">
          <div className="home-section-head">
            <div>
              <span className="home-eyebrow">Thoughtful health packages</span>
              <h2>A little more peace of mind</h2>
              <p>Explore convenient checkups designed around different health priorities.</p>
            </div>
            <Link to="/packages" className="home-text-link">View all packages <ArrowRight size={16} /></Link>
          </div>
          <div className="home-slider-wrap">
            <div className="home-slider home-package-slider" ref={packageTrack}>
              {PACKAGES.map((item, index) => (
                <article className="home-package-card" key={item.name}>
                  <div className={`home-package-art home-package-art-${index % 4}`}>
                    <img
                      src={[
                        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80',
                        'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=700&q=80',
                        'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=700&q=80',
                        'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
                      ][index % 4]}
                      alt=""
                      loading="lazy"
                    />
                    <span><Icon name={item.icon} size={21} /></span>
                  </div>
                  <div className="home-package-body">
                    <span className="home-package-label">{item.popular ? 'Popular choice' : 'Health package'}</span>
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                    <div className="home-package-bottom">
                      <strong>₹ {item.price.toLocaleString('en-IN')}</strong>
                      <Link to="/packages" aria-label={`View ${item.name}`}><ArrowRight size={17} /></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="home-slider-controls">
              <button type="button" onClick={() => slide(packageTrack, -1)} aria-label="Scroll packages left"><ArrowLeft size={17} /></button>
              <button type="button" onClick={() => slide(packageTrack, 1)} aria-label="Scroll packages right"><ArrowRight size={17} /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-about">
        <div className="container home-about-grid">
          <div className="home-about-visual">
            <img
              src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1100&q=85"
              alt="A bright, modern diagnostic laboratory"
              loading="lazy"
            />
            <div className="home-about-caption"><span><FlaskConical size={20} /></span><b>Carefully considered.<br />Professionally delivered.</b></div>
          </div>
          <div className="home-about-copy">
            <span className="home-eyebrow">A better lab experience</span>
            <h2>We make understanding your health a little easier.</h2>
            <p>Healthcare can feel complicated. We make the diagnostic part more straightforward with thoughtful service, dependable testing, and clear communication at every step.</p>
            <div className="home-feature-list">
              {careFeatures.map(([FeatureIcon, title, description]) => (
                <div className="home-feature" key={title}>
                  <span><FeatureIcon size={19} /></span>
                  <div><b>{title}</b><small>{description}</small></div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn btn-outline home-about-button">Get to know us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="home-section home-steps-section">
        <div className="container">
          <div className="home-centered-head">
            <span className="home-eyebrow">Simple from start to finish</span>
            <h2>Getting tested, made easy</h2>
            <p>Three simple steps to move forward with confidence.</p>
          </div>
          <div className="home-steps">
            {steps.map(([number, title, description, StepIcon], index) => (
              <div className="home-step" key={number}>
                <span className="home-step-number">{number}</span>
                <span className="home-step-icon"><StepIcon /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                {index < steps.length - 1 && <ArrowRight className="home-step-arrow" size={20} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container home-final-cta">
        <div className="home-cta-icon"><HeartPulse size={30} /></div>
        <div><span>Take the next step</span><h2>Make time for your health.</h2><p>Our team is here to help you find the right test or package.</p></div>
        <Link to="/contact" className="btn btn-white">Book an appointment <ArrowRight size={16} /></Link>
      </section>
    </div>
  )
}
