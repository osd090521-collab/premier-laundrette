'use client'

import { business } from '../data/business'
import { useCountUp, useScrollAnimation } from '../hooks/useScrollAnimation'
import styles from './TrustStrip.module.css'

/**
 * Four numbers, every one of them checkable. No "10,000 happy customers".
 */
const stats = [
  { value: business.rating, decimals: 1, label: 'Google rating' },
  { value: business.reviewCount, decimals: 0, suffix: '', label: 'Five-star reviews' },
  { value: 7, decimals: 0, label: 'Days open a week' },
  { value: 3, decimals: 0, suffix: ' min', label: `Walk from ${business.nearestStation}` },
]

function Stat({
  value,
  decimals,
  suffix,
  label,
  start,
}: {
  value: number
  decimals: number
  suffix?: string
  label: string
  start: boolean
}) {
  const n = useCountUp(value, start)
  return (
    <div className={styles.stat}>
      <span className={styles.value}>
        {n.toFixed(decimals)}
        {suffix}
      </span>
      <span className={styles.label}>{label}</span>
    </div>
  )
}

export default function TrustStrip() {
  const { ref, isVisible } = useScrollAnimation(0.3)

  return (
    <section className={styles.strip} ref={ref} aria-label="At a glance">
      <div className={`container ${styles.inner}`}>
        {stats.map((s) => (
          <Stat key={s.label} {...s} start={isVisible} />
        ))}
      </div>
    </section>
  )
}
