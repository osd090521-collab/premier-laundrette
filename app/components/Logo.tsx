import styles from './Logo.module.css'

/** The mark on its own — a hanger inside a roundel. Inherits currentColor. */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg
      className={styles.mark}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="24" r="22" strokeWidth="2" />
      <path d="M24 19.5V16a3 3 0 1 0-3-3" strokeWidth="2" />
      <path d="M24 20.5 12.6 30.4H35.4Z" strokeWidth="2" />
      <path d="M14.8 34.2h18.4" strokeWidth="1.6" />
    </svg>
  )
}

/** Full lockup: mark + wordmark. `invert` for use on the dark footer. */
export default function Logo({
  invert = false,
  size = 44,
}: {
  invert?: boolean
  size?: number
}) {
  return (
    <span className={`${styles.lockup} ${invert ? styles.invert : ''}`}>
      <LogoMark size={size} />
      <span className={styles.words}>
        <span className={styles.name}>Premier</span>
        <span className={styles.tagline}>Laundrette &amp; Dry Cleaning</span>
      </span>
    </span>
  )
}
