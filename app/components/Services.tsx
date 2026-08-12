'use client'

import { business, services } from '../data/business'
import { serviceIcons } from './ServiceIcons'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import styles from './Services.module.css'

export default function Services() {
  const { ref, isVisible } = useScrollAnimation(0.08)

  return (
    <section id="services" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className={styles.head}>
          <div className={`reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>
            <span className="eyebrow">What we do</span>
            <h2 className={styles.title}>
              Everything your wardrobe
              <br />
              needs, under <em>one roof</em>
            </h2>
          </div>
          <p className={`${styles.lede} reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>
            A full laundrette, a dry cleaner and a tailor in the same shop — so a suit can be
            cleaned, pressed and taken in without leaving Thornbury Road.
          </p>
        </div>

        <div className={`${styles.grid} stagger`}>
          {services.map((s, i) => {
            const Icon = serviceIcons[s.slug]
            return (
              <article
                key={s.slug}
                className={`${styles.card} reveal reveal-rise ${isVisible ? 'is-visible' : ''}`}
                style={{ '--i': i } as React.CSSProperties}
              >
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={styles.icon}>
                  <Icon />
                </span>
                <h3 className={styles.name}>{s.name}</h3>
                <p className={styles.desc}>{s.desc}</p>
                <span className={styles.tag}>{s.tag}</span>
              </article>
            )
          })}
        </div>

        <p className={`${styles.note} reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>
          Not sure whether we handle it? Call{' '}
          <a href={business.phoneHref}>{business.phone}</a> — we almost certainly do.
        </p>
      </div>
    </section>
  )
}
