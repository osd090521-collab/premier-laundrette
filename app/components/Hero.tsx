'use client'

import { useEffect, useState } from 'react'
import { business, reviewBadges } from '../data/business'
import ReviewBadges from './ReviewBadges'
import styles from './Hero.module.css'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    // One frame's delay so the entrance transition actually runs on first paint.
    const id = requestAnimationFrame(() => setLoaded(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section className={styles.hero} id="top">
      <div className={`container ${styles.inner} ${loaded ? styles.loaded : ''}`}>
        <div className={styles.text}>
          <span className={`eyebrow ${styles.eyebrow}`}>Osterley &middot; Isleworth &middot; TW7</span>

          {/* Big, full-colour platform badges sit ABOVE the headline: the brief is that
              you see the rating the instant the page opens, not after a scroll. */}
          <div className={styles.badges}>
            <ReviewBadges badges={reviewBadges} />
          </div>

          <h1 className={styles.headline}>
            Laundry, dry cleaning
            <br />
            and <em>tailoring</em> done properly.
          </h1>

          <p className={styles.sub}>
            An independent laundrette and dry cleaner on Thornbury Road, Osterley. Service washes,
            hand-finished dry cleaning and in-house alterations — open seven days, with collection
            and delivery available.
          </p>

          <div className={styles.ctas}>
            <a href={business.phoneHref} className={styles.primary}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {business.phone}
            </a>
            <a href="#services" className={styles.secondary}>
              See our services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.media}>
          <div className={styles.frame}>
            <img
              src="/photos/storefront.jpg"
              alt="The Premier Laundrette &amp; Dry Cleaning shopfront on Thornbury Road, Isleworth"
              width={800}
              height={600}
              loading="eager"
              fetchPriority="high"
            />
          </div>

          {/* Floating card, offset over the photo — borrowed from premium retail layouts. */}
          <div className={styles.floatCard}>
            <span className={styles.floatLabel}>In house</span>
            <span className={styles.floatValue}>Tailoring &amp; alterations</span>
            <span className={styles.floatNote}>Hems, zips, linings, repairs</span>
          </div>
        </div>
      </div>

      <a href="#reviews" className={styles.scrollCue} aria-label="Scroll to reviews">
        <span className={styles.scrollLine} />
      </a>
    </section>
  )
}
