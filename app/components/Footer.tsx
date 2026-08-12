import { business, services } from '../data/business'
import Logo from './Logo'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo invert />
            <p className={styles.blurb}>
              An independent laundrette, dry cleaners and tailor on Thornbury Road, looking after
              Osterley and Isleworth seven days a week.
            </p>
            <a
              href={business.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ratingPill}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6c-.3 1.4-1.1 2.6-2.3 3.4v2.8h3.7c2.2-2 3.4-5 3.4-8.2z" />
                <path fill="#34A853" d="M12 23c3.1 0 5.7-1 7.6-2.8l-3.7-2.8c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3c1.9 3.7 5.7 6.2 10.2 6.2z" />
                <path fill="#FBBC05" d="M5.6 13.8c-.2-.7-.4-1.4-.4-2.3s.1-1.6.4-2.3v-3H1.8C1 7.8.6 9.6.6 11.5s.4 3.7 1.2 5.3l3.8-3z" />
                <path fill="#EA4335" d="M12 4.8c1.7 0 3.2.6 4.4 1.7l3.3-3.3C17.7 1.3 15.1.2 12 .2 7.5.2 3.7 2.7 1.8 6.4l3.8 3c.9-2.7 3.4-4.6 6.4-4.6z" />
              </svg>
              {business.rating.toFixed(1)} on Google · {business.reviewCount} reviews
            </a>
          </div>

          <nav className={styles.col} aria-label="Services">
            <h3 className={styles.colTitle}>Services</h3>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <a href="#services">{s.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Visit</h3>
            <address className={styles.address}>
              {business.address.line1}
              <br />
              {business.address.locality}
              <br />
              {business.address.postcode}
            </address>
            <p className={styles.hoursLine}>
              Mon–Sat 9am–7pm
              <br />
              Sun 10am–5pm
              <br />
              <span className={styles.dim}>{business.holidayNote}</span>
            </p>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contact</h3>
            <ul>
              <li>
                <a href={business.phoneHref}>{business.phone}</a>
              </li>
              <li>
                <a href={business.mobileHref}>{business.mobile}</a>
              </li>
              <li>
                <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className={styles.email}>
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          {/* Credit, not an advert — the site was built free of charge. */}
          <p className={styles.credit}>Website by Mint &amp; Co</p>
        </div>
      </div>
    </footer>
  )
}
