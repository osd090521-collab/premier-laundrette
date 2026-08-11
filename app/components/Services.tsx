import styles from './Services.module.css'

const services = [
  { icon: '👕', name: 'Dry Cleaning', desc: 'Professional dry cleaning for suits, dresses, and delicate fabrics' },
  { icon: '🧺', name: 'Laundry Service', desc: 'High-quality laundry cleaning with fast turnaround' },
  { icon: '✂️', name: 'Alterations & Repairs', desc: 'Expert tailoring and clothing repairs' },
  { icon: '🛏️', name: 'Bedding Cleaning', desc: 'Specialized cleaning for quilts, duvets, and bedding' },
  { icon: '🚚', name: 'Delivery Service', desc: 'Free local delivery for your convenience' },
  { icon: '🧵', name: 'General Cleaning', desc: 'All your clothing care needs in one place' },
]

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <h2>Our Services</h2>
        <p className={styles.intro}>Complete laundry and dry cleaning solutions for your wardrobe</p>

        <div className={styles.grid}>
          {services.map((service, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.icon}>{service.icon}</div>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
