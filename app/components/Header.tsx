import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.logo}>
            <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Premier Laundrette</h1>
            <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.7 }}>& Dry Cleaning</p>
          </div>
          <nav className={styles.nav}>
            <a href="#services">Services</a>
            <a href="#hours">Hours</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact" className={styles.cta}>Contact</a>
          </nav>
        </div>
      </div>
    </header>
  )
}
