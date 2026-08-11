import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.section}>
            <h4>Premier Laundrette</h4>
            <p>Professional laundry and dry cleaning services since 1995.</p>
          </div>

          <div className={styles.section}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#hours">Hours</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4>Contact</h4>
            <ul className={styles.contactList}>
              <li><a href="tel:02085603120">📞 020 8560 3120</a></li>
              <li><a href="mailto:premierlaundrette@gmail.com">✉️ premierlaundrette@gmail.com</a></li>
              <li>📍 Isleworth, London</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {currentYear} Premier Laundrette & Dry Cleaning. All rights reserved.</p>
          <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>
            Built with care by <a href="https://mintandco.io" target="_blank" rel="noopener noreferrer">Mint & Co</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
