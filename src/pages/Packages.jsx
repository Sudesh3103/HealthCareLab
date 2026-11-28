import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BadgeCheck, CalendarCheck, Clock3, FlaskConical,
  HeartHandshake, UsersRound,
} from 'lucide-react'
import PackageCard from '../components/PackageCard.jsx'
import { PACKAGES } from '../data.js'

const filters = {
  All: null,
  Basic: [0],
  Comprehensive: [1],
  Specialized: [2, 3, 4],
}

const highlights = [
  [BadgeCheck, 'Thoughtfully selected', 'Packages for different health needs'],
  [FlaskConical, 'Wide test selection', 'Routine and specialized testing'],
  [UsersRound, 'People-first support', 'Guidance from our lab team'],
  [Clock3, 'Clear reporting', 'Reports shared with care'],
]

const addOns = ['Vitamin D', 'Vitamin B12', 'HbA1c', 'Thyroid Profile', 'Allergy Test', 'Cancer Markers']

export default function Packages() {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const visiblePackages = filters[selectedFilter]
    ? PACKAGES.filter((_, index) => filters[selectedFilter].includes(index))
    : PACKAGES

  return (
    <div className="packages-page">
      <section className="packages-hero">
        <img
          className="packages-hero-image"
          src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1800&q=85"
          alt=""
          fetchpriority="high"
        />
        <div className="packages-hero-overlay" />
        <div className="container packages-hero-content">
          <div className="packages-hero-copy">
            <span className="packages-kicker">Our packages</span>
            <h1>Health checkups,<br /><em>made for you.</em></h1>
            <p>Explore thoughtfully designed health packages for preventive care and everyday peace of mind.</p>
            <Link to="/contact" className="btn btn-primary packages-hero-button"><CalendarCheck size={16} /> Find your package</Link>
          </div>
          <div className="packages-breadcrumb"><Link to="/">Home</Link><span>/</span><b>Packages</b></div>
        </div>
      </section>

      <section className="packages-highlights">
        <div className="container packages-highlights-grid">
          {highlights.map(([HighlightIcon, title, description]) => (
            <div className="packages-highlight" key={title}>
              <span><HighlightIcon size={22} /></span>
              <div><b>{title}</b><small>{description}</small></div>
            </div>
          ))}
        </div>
      </section>

      <section className="packages-list-section">
        <div className="container">
          <div className="packages-heading">
            <div>
              <span className="packages-eyebrow">Explore your options</span>
              <h2>Find a package that fits your needs</h2>
              <p>Compare package highlights and choose a good place to start.</p>
            </div>
            <div className="packages-filter" aria-label="Filter packages">
              {Object.keys(filters).map(filter => (
                <button
                  type="button"
                  key={filter}
                  className={selectedFilter === filter ? 'is-selected' : ''}
                  aria-pressed={selectedFilter === filter}
                  onClick={() => setSelectedFilter(filter)}
                >
                  {filter === 'All' ? 'All packages' : filter}
                </button>
              ))}
            </div>
          </div>
          <div className="packages-grid" aria-live="polite">
            {visiblePackages.map((item, index) => (
              <PackageCard key={item.name} p={item} index={PACKAGES.indexOf(item)} delay={index} />
            ))}
          </div>

          <div className="packages-addons">
            <div className="packages-addons-icon"><FlaskConical size={21} /></div>
            <div className="packages-addons-copy">
              <span className="packages-eyebrow">Personalize your checkup</span>
              <h3>Ask us about add-on tests</h3>
              <p>Some tests may be available separately. Contact our team to learn more.</p>
            </div>
            <div className="packages-addons-chips">{addOns.map(test => <span key={test}>{test}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="container packages-cta">
        <div className="packages-cta-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80"
            alt=""
            loading="lazy"
          />
        </div>
        <div className="packages-cta-icon"><HeartHandshake size={25} /></div>
        <div className="packages-cta-copy">
          <span>Need a little guidance?</span>
          <h2>Let’s find the right package for you.</h2>
          <p>Talk to our team about your questions or booking options.</p>
        </div>
        <Link to="/contact" className="btn btn-white">Talk to our team <ArrowRight size={15} /></Link>
      </section>
    </div>
  )
}
