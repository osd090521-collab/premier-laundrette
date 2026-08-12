'use client'

import { business } from '../data/business'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import styles from './ReviewCTA.module.css'

/**
 * The whole commercial point of this site: turn happy customers into Google reviews.
 * One ask, one button, no competing links.
 */
export default function ReviewCTA() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section className={styles.band} ref={ref} aria-labelledby="review-cta-title">
      <div className={`container ${styles.inner}`}>
        <div className={`reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>
          <span className={styles.eyebrow}>One small favour</span>
          <h2 id="review-cta-title" className={styles.title}>
            Been in recently? <em>Tell people.</em>
          </h2>
          <p className={styles.copy}>
            We&rsquo;re a small independent shop — a word from you on Google does more for us than
            any advert. It takes about thirty seconds.
          </p>
        </div>

        <a
          href={business.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.button} reveal reveal-scale ${isVisible ? 'is-visible' : ''}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6c-.3 1.4-1.1 2.6-2.3 3.4v2.8h3.7c2.2-2 3.4-5 3.4-8.2z" />
            <path fill="#34A853" d="M12 23c3.1 0 5.7-1 7.6-2.8l-3.7-2.8c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3c1.9 3.7 5.7 6.2 10.2 6.2z" />
            <path fill="#FBBC05" d="M5.6 13.8c-.2-.7-.4-1.4-.4-2.3s.1-1.6.4-2.3v-3H1.8C1 7.8.6 9.6.6 11.5s.4 3.7 1.2 5.3l3.8-3z" />
            <path fill="#EA4335" d="M12 4.8c1.7 0 3.2.6 4.4 1.7l3.3-3.3C17.7 1.3 15.1.2 12 .2 7.5.2 3.7 2.7 1.8 6.4l3.8 3c.9-2.7 3.4-4.6 6.4-4.6z" />
          </svg>
          Leave a Google review
        </a>
      </div>
    </section>
  )
}
