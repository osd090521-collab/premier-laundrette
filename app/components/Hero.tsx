import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.text}>
            <h1>Premium Laundry & Dry Cleaning Service</h1>
            <p className={styles.subtitle}>
              Professional care for your clothes since 1995. We deliver quality, reliability, and fresh results every time.
            </p>
            <div className={styles.ctas}>
              <a href="tel:02085603120" className={styles.primary}>
                📞 Call Now: 020 8560 3120
              </a>
              <a href="mailto:premierlaundrette@gmail.com" className={styles.secondary}>
                Email us
              </a>
            </div>
          </div>
          <div className={styles.image}>
            <div className={styles.placeholder}>
              <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="300" fill="#E8DCC8"/>
                <rect x="20" y="20" width="360" height="200" rx="8" fill="#FAFAF8" stroke="#E0E0E0" strokeWidth="2"/>
                <text x="200" y="150" textAnchor="middle" fontSize="18" fill="#6E837D" fontFamily="Inter">
                  Premier Laundrette & Dry Cleaning
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
