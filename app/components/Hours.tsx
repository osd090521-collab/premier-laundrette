import styles from './Hours.module.css'

const hours = [
  { day: 'Monday – Saturday', time: '9:00 AM – 7:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 5:00 PM' },
  { day: 'Bank Holidays', time: 'Closed' },
]

export default function Hours() {
  return (
    <section id="hours" className={styles.hours}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <h2>Hours & Location</h2>
            <p>Open 7 days a week. Drop off anytime during business hours.</p>
          </div>

          <div className={styles.right}>
            <div className={styles.hoursBox}>
              <h3>Opening Hours</h3>
              <div className={styles.hoursList}>
                {hours.map((h, idx) => (
                  <div key={idx} className={styles.hourItem}>
                    <span className={styles.day}>{h.day}</span>
                    <span className={styles.time}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.addressBox}>
              <h3>Visit Us</h3>
              <p>
                161a Thornbury Rd<br />
                Osterley<br />
                Isleworth TW7 4QG<br />
                <strong>United Kingdom</strong>
              </p>
              <a href="https://maps.google.com/?q=161a+Thornbury+Road+Osterley+Isleworth" target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
                View on Google Maps →
              </a>
            </div>

            <div className={styles.contactBox}>
              <h3>Get in Touch</h3>
              <p>
                <strong>Phone:</strong><br />
                <a href="tel:02085603120">020 8560 3120</a>
              </p>
              <p>
                <strong>Email:</strong><br />
                <a href="mailto:premierlaundrette@gmail.com">premierlaundrette@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
