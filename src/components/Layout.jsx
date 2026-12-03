import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Phone, Mail, MapPin, CalendarCheck, Droplet, Facebook, Instagram, Linkedin, Youtube, Menu as MenuIcon, X, MessageCircle } from 'lucide-react'
import { CONTACT, NAV } from '../data.js'

const whatsappMessage = 'Hello HealthCare Lab, I would like to know more about your tests and services.'
const whatsappLink = `https://wa.me/${CONTACT.phone.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappMessage)}`

function Logo({ light }) {
  return (
    <Link to="/" className={'logo ' + (light ? 'light' : '')}>
      <Droplet size={40} fill="currentColor" strokeWidth={1.2} />
      <span><b>HealthCare Lab</b><small>Accurate Results. Better Tomorrow</small></span>
    </Link>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }, [pathname])
  return (
    <>
      <div className="topbar"><div className="container row between">
        <div className="row gap-lg">
          <span><Phone size={14} /> {CONTACT.phone}</span>
          <span><Mail size={14} /> {CONTACT.email}</span>
          <span><MapPin size={14} /> {CONTACT.address}</span>
        </div>
        <span className="tag">Fast <i>|</i> Accurate <i>|</i> Trusted</span>
      </div></div>
      <header className="header"><div className="container row between">
        <Logo />
        <nav id="main-navigation" className={'nav' + (menuOpen ? ' nav-open' : '')}>
          {NAV.map(([n, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>{n}</NavLink>)}
        </nav>
        <Link to="/contact" className="btn btn-primary"><CalendarCheck size={18} /> Book Test</Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
      </div></header>
      <main><Outlet /></main>
      <a className="whatsapp-float" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat with HealthCare Lab on WhatsApp">
        <span className="whatsapp-icon" aria-hidden="true">
          <MessageCircle size={27} />
          <Phone size={13} />
        </span>
      </a>
      <footer className="footer">
        <div className="container row between wrap">
          <Logo light />
          <nav className="foot-nav">{NAV.map(([n, to]) => <Link key={to} to={to}>{n}</Link>)}</nav>
          <div className="foot-contact">
            <div><Phone size={13} /> {CONTACT.phone}</div>
            <div><Mail size={13} /> {CONTACT.email}</div>
            <div><MapPin size={13} /> {CONTACT.address}</div>
          </div>
          <div className="social row gap"><Facebook size={18} /><Instagram size={18} /><Linkedin size={18} /><Youtube size={18} /></div>
        </div>
        <div className="copy"><div className="container row between wrap">
          <span>© 2026 HealthCare Lab. All rights reserved.</span>
          <span className="script">Healthy today <i>|</i> Brighter tomorrow</span>
        </div></div>
      </footer>
    </>
  )
}
