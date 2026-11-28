import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Phone, Mail, MapPin, CalendarCheck, Droplet, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import { CONTACT, NAV } from '../data.js'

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
  useEffect(() => {
    window.scrollTo(0, 0)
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
        <nav className="nav">
          {NAV.map(([n, to]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>{n}</NavLink>)}
        </nav>
        <Link to="/contact" className="btn btn-primary"><CalendarCheck size={18} /> Book Test</Link>
      </div></header>
      <main><Outlet /></main>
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
          <span>© 2025 HealthCare Lab. All rights reserved.</span>
          <span className="script">Healthy today <i>|</i> Brighter tomorrow</span>
        </div></div>
      </footer>
    </>
  )
}
