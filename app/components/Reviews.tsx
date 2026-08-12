'use client'

import { business, reviews } from '../data/business'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import styles from './Reviews.module.css'

function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className={styles.stars} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5l2.9 5.9 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5L2.5 9.3l6.6-.9z" />
        </svg>
      ))}
    </span>
  )
}

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6c-.3 1.4-1.1 2.6-2.3 3.4v2.8h3.7c2.2-2 3.4-5 3.4-8.2z" />
      <path fill="#34A853" d="M12 23c3.1 0 5.7-1 7.6-2.8l-3.7-2.8c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3c1.9 3.7 5.7 6.2 10.2 6.2z" />
      <path fill="#FBBC05" d="M5.6 13.8c-.2-.7-.4-1.4-.4-2.3s.1-1.6.4-2.3v-3H1.8C1 7.8.6 9.6.6 11.5s.4 3.7 1.2 5.3l3.8-3z" />
      <path fill="#EA4335" d="M12 4.8c1.7 0 3.2.6 4.4 1.7l3.3-3.3C17.7 1.3 15.1.2 12 .2 7.5.2 3.7 2.7 1.8 6.4l3.8 3c.9-2.7 3.4-4.6 6.4-4.6z" />
    </svg>
  )
}

export default function Reviews() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="reviews" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className={`${styles.head} reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">What people say</span>
          <h2 className={styles.title}>
            Rated <em>{business.rating.toFixed(1)}</em> on Google
          </h2>
          <p className={styles.lede}>
            {business.reviewCount} reviews from Osterley and Isleworth neighbours — every one of
            them five stars.
          </p>
        </div>

        <div className={`${styles.grid} stagger ${isVisible ? 'is-visible' : ''}`}>
          {reviews.map((r, i) => (
            <blockquote
              key={r.name}
              className={`${styles.card} reveal reveal-rise ${isVisible ? 'is-visible' : ''}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              <span className={styles.quoteMark} aria-hidden="true">
                &ldquo;
              </span>
              <Stars n={r.stars} />
              <p className={styles.text}>{r.text}</p>
              <footer className={styles.author}>
                <span className={styles.avatar} aria-hidden="true">
                  {r.name.charAt(0)}
                </span>
                <span>
                  <span className={styles.name}>{r.name}</span>
                  <span className={styles.when}>
                    <GoogleG /> Google review · {r.when}
                  </span>
                </span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className={`${styles.actions} reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>
          <a
            href={business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ghost}
          >
            <GoogleG />
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  )
}
