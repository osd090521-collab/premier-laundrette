'use client'

import { useEffect, useState } from 'react'
import Logo from './Logo'
import { business } from '../data/business'
import styles from './Header.module.css'

const links = [
  { href: '#reviews', label: 'Reviews' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'The Shop' },
  { href: '#hours', label: 'Find Us' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Don't leave the page scrollable behind an open mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.logoLink} aria-label={`${business.name} — home`}>
          <Logo />
        </a>

        <nav className={styles.nav} aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>
              {l.label}
            </a>
          ))}
          <a href={business.phoneHref} className={styles.cta}>
            {business.phone}
          </a>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`${styles.burgerBar} ${open ? styles.bar1 : ''}`} />
          <span className={`${styles.burgerBar} ${open ? styles.bar2 : ''}`} />
          <span className={`${styles.burgerBar} ${open ? styles.bar3 : ''}`} />
        </button>
      </div>

      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}>
        {links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            className={styles.drawerLink}
            style={{ transitionDelay: `${open ? 80 + i * 55 : 0}ms` }}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <a href={business.phoneHref} className={styles.drawerCta} onClick={() => setOpen(false)}>
          Call {business.phone}
        </a>
      </div>
    </header>
  )
}
