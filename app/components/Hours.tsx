'use client'

import { business } from '../data/business'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import styles from './Hours.module.css'

/** Mon–Sat share one row because they share one set of hours — [card]. */
const rows = [
  { day: 'Monday – Saturday', time: '9:00am – 7:00pm', days: [1, 2, 3, 4, 5, 6] },
  { day: 'Sunday', time: '10:00am – 5:00pm', days: [0] },
]

/**
 * The map is the keyless `output=embed` form pointed at the real coordinates from
 * the Google listing — no API key, no billing account, and it can't silently break
 * the way a copy-pasted `pb=` blob does.
 */
const mapSrc = `https://www.google.com/maps?q=${business.geo.lat},${business.geo.lng}&z=16&output=embed`

export default function Hours() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const today = new Date().getDay()

  return (
    <section id="hours" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className={styles.inner}>
          <div className={`${styles.left} reveal reveal-left ${isVisible ? 'is-visible' : ''}`}>
            <span className="eyebrow">Find us</span>
            <h2 className={styles.title}>
              Three minutes from
              <br />
              <em>Osterley</em> station
            </h2>
            <p className={styles.lede}>
              Open seven days a week. No appointment — walk in with your bag and we&rsquo;ll take
              it from there.
            </p>

            <div className={styles.hoursCard}>
              <h3 className={styles.cardTitle}>Opening hours</h3>
              <dl className={styles.list}>
                {rows.map((r) => {
                  const isToday = r.days.includes(today)
                  return (
                    <div key={r.day} className={`${styles.row} ${isToday ? styles.today : ''}`}>
                      <dt>
                        {r.day}
                        {isToday && <span className={styles.todayTag}>Today</span>}
                      </dt>
                      <dd>{r.time}</dd>
                    </div>
                  )
                })}
                <div className={styles.row}>
                  <dt>Bank holidays</dt>
                  <dd className={styles.closed}>Closed</dd>
                </div>
              </dl>
            </div>

            <address className={styles.address}>
              {business.address.line1}
              <br />
              {business.address.locality}
              <br />
              {business.address.postcode}
            </address>

            <a
              href={business.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.directions}
            >
              Get directions
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className={`${styles.right} reveal reveal-right ${isVisible ? 'is-visible' : ''}`}>
            <div className={styles.mapFrame}>
              <iframe
                src={mapSrc}
                title={`Map showing ${business.name} on Thornbury Road`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
