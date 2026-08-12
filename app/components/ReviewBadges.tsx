/**
 * Big platform review badges for the hero — the first thing above the fold.
 *
 * Reusable across every site we build: pass the platforms that are REAL for that
 * business. Each badge uses the platform's own brand mark, at full colour, so it
 * reads as a genuine third-party badge rather than a generic star row.
 *
 * Rule: a badge only ships if the rating is verified on that platform. We do not
 * render a Trustpilot or Facebook badge for a business that isn't on Trustpilot
 * or Facebook — a fake trust badge is the fastest way to lose trust.
 */

import styles from './ReviewBadges.module.css'

export type Platform = 'google' | 'trustpilot' | 'facebook'

export type Badge = {
  platform: Platform
  label: string
  rating: number
  count?: number
  href: string
}

function Mark({ platform }: { platform: Platform }) {
  if (platform === 'google') {
    return (
      <svg viewBox="0 0 48 48" className={styles.mark} aria-hidden="true">
        <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.9c-.5 2.8-2.1 5.1-4.5 6.7v5.6h7.2c4.2-3.9 6.5-9.6 6.5-16.3z" />
        <path fill="#34A853" d="M24 46c6.1 0 11.2-2 14.9-5.5l-7.2-5.6c-2 1.4-4.6 2.2-7.7 2.2-5.9 0-10.9-4-12.7-9.3H3.9v5.8C7.6 41.1 15.2 46 24 46z" />
        <path fill="#FBBC05" d="M11.3 27.8c-.5-1.4-.7-2.8-.7-4.3s.3-3 .7-4.3v-5.8H3.9C2.4 16.4 1.6 19.6 1.6 23.5s.8 7.1 2.3 10.1l7.4-5.8z" />
        <path fill="#EA4335" d="M24 9.9c3.3 0 6.3 1.1 8.7 3.4l6.4-6.4C35.2 3.2 30.1 1 24 1 15.2 1 7.6 5.9 3.9 13.4l7.4 5.8C13.1 13.9 18.1 9.9 24 9.9z" />
      </svg>
    )
  }
  if (platform === 'trustpilot') {
    return (
      <svg viewBox="0 0 48 48" className={styles.mark} aria-hidden="true">
        <path fill="#00B67A" d="M24 2.5l6.6 13.4 14.8 2.1-10.7 10.4 2.5 14.7L24 36.2 10.8 43.1l2.5-14.7L2.6 18l14.8-2.1z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 48 48" className={styles.mark} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#1877F2" />
      <path
        fill="#fff"
        d="M32 24h-5.4v16h-6.8V24H16v-5.8h3.8v-4c0-4.4 2.6-7.2 7.6-7.2h5.2v5.8h-3.5c-1.4 0-2.5.5-2.5 2.2v3.2H32z"
      />
    </svg>
  )
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className={styles.stars} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className={i <= Math.round(rating) ? styles.on : styles.off}>
          <path
            fill="currentColor"
            d="M12 2.5l2.9 5.9 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5L2.5 9.3l6.6-.9z"
          />
        </svg>
      ))}
    </span>
  )
}

export default function ReviewBadges({ badges }: { badges: readonly Badge[] }) {
  return (
    <div className={styles.row}>
      {badges.map((b) => (
        <a
          key={b.platform}
          className={styles.badge}
          href={b.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${b.label}: rated ${b.rating.toFixed(1)} out of 5${
            b.count ? ` from ${b.count} reviews` : ''
          } — opens in a new tab`}
        >
          <Mark platform={b.platform} />
          <span className={styles.body}>
            <span className={styles.label}>{b.label}</span>
            <Stars rating={b.rating} />
            <span className={styles.meta}>
              <strong>{b.rating.toFixed(1)}</strong>
              {b.count ? ` · ${b.count} reviews` : ''}
            </span>
          </span>
        </a>
      ))}
    </div>
  )
}
