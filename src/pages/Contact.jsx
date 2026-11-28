import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, CalendarDays, CheckCircle2, Clock3, Mail, MapPin,
  MessageSquareText, Phone, Send,
} from 'lucide-react'
import { CONTACT, PACKAGES } from '../data.js'

const contactDetails = [
  { icon: Phone, title: 'Call us', text: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, '')}` },
  { icon: Mail, title: 'Email us', text: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: MapPin, title: 'Visit us', text: CONTACT.address },
  { icon: Clock3, title: 'Working hours', text: 'Mon – Sat: 7:00 AM – 8:00 PM\nSun: 8:00 AM – 2:00 PM' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const submitRequest = event => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <img
          className="contact-hero-image"
          src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1800&q=85"
          alt=""
          fetchpriority="high"
        />
        <div className="contact-hero-overlay" />
        <div className="container contact-hero-content">
          <div className="contact-hero-copy">
            <span className="contact-kicker">We’re here to help</span>
            <h1>Contact <em>Us</em></h1>
            <p>Get in touch with our team for test bookings, reports, or any assistance.</p>
          </div>
          <div className="contact-breadcrumb"><Link to="/">Home</Link><span>/</span><b>Contact Us</b></div>
        </div>
      </section>

      <section className="contact-main-section">
        <div className="container contact-main-grid">
          <div className="contact-info-list">
            {contactDetails.map(({ icon: ContactIcon, title, text, href }) => {
              const content = <><b>{title}</b><span>{text}</span></>
              return (
                <article className="contact-info-card" key={title}>
                  <span className="contact-info-icon"><ContactIcon size={21} /></span>
                  {href ? <a href={href} className="contact-info-content">{content}</a> : <div className="contact-info-content">{content}</div>}
                </article>
              )
            })}
          </div>

          <section className="contact-form-card" aria-labelledby="contact-form-title">
            {sent ? (
              <div className="contact-success" role="status">
                <span><CheckCircle2 size={26} /></span>
                <h2 id="contact-form-title">Thanks for reaching out</h2>
                <p>This demo form isn’t connected to a booking system yet. Please call or email us directly to make a real appointment.</p>
                <div className="contact-success-links">
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}><Phone size={15} /> {CONTACT.phone}</a>
                  <a href={`mailto:${CONTACT.email}`}><Mail size={15} /> {CONTACT.email}</a>
                </div>
              </div>
            ) : (
              <>
                <span className="contact-eyebrow">Contact our team</span>
                <h2 id="contact-form-title">Send us a message</h2>
                <p className="contact-form-intro">Share a few details and let us know how we can help.</p>
                <form className="contact-form" onSubmit={submitRequest}>
                  <div className="contact-form-row">
                    <label className="contact-field">
                      <span>Your name</span>
                      <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
                    </label>
                    <label className="contact-field">
                      <span>Phone number</span>
                      <input name="phone" type="tel" placeholder="Phone number" autoComplete="tel" required />
                    </label>
                  </div>
                  <label className="contact-field">
                    <span>Email address</span>
                    <input name="email" type="email" placeholder="Email address" autoComplete="email" required />
                  </label>
                  <div className="contact-form-row">
                    <label className="contact-field">
                      <span>How can we help?</span>
                      <select name="topic" defaultValue="" required>
                        <option value="" disabled>Choose a topic</option>
                        <option>Book a test</option>
                        <option>Health packages</option>
                        <option>Test results</option>
                        <option>Home sample collection</option>
                        <option>Other question</option>
                      </select>
                    </label>
                    <label className="contact-field">
                      <span>Preferred date (optional)</span>
                      <input name="date" type="date" aria-label="Preferred date (optional)" />
                    </label>
                  </div>
                  <label className="contact-field contact-message-field">
                    <span>Your message</span>
                    <textarea name="message" rows="4" placeholder="Tell us a little more (optional)" />
                  </label>
                  <button className="btn btn-primary contact-submit" type="submit">Send message <Send size={15} /></button>
                  <small className="contact-form-note">This demo form does not send or store your information.</small>
                </form>
              </>
            )}
          </section>

          <aside className="contact-location-card">
            <div className="contact-map-art" aria-label="Map illustration of Kolhapur">
              <span className="contact-map-road contact-map-road-one" />
              <span className="contact-map-road contact-map-road-two" />
              <span className="contact-map-road contact-map-road-three" />
              <span className="contact-map-green contact-map-green-one" />
              <span className="contact-map-green contact-map-green-two" />
              <div className="contact-map-marker"><span>HealthCare Lab</span><MapPin size={32} fill="currentColor" /></div>
            </div>
            <div className="contact-location-details">
              <span className="contact-location-icon"><MapPin size={21} /></span>
              <div><h3>Our location</h3><p>{CONTACT.address}</p></div>
            </div>
            <a
              className="contact-directions"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={15} /> Get directions <ArrowRight size={14} />
            </a>
            <div className="contact-location-foot"><CalendarDays size={14} /> Walk-ins and appointments welcome</div>
          </aside>
        </div>
      </section>

      <section className="container contact-bottom-note">
        <MessageSquareText size={18} />
        <p>Need help choosing a test? <Link to="/services">Explore our services</Link> or <Link to="/packages">browse health packages</Link>.</p>
      </section>
    </div>
  )
}
