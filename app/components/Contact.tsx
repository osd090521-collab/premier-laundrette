'use client'

import { business } from '../data/business'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import styles from './Contact.module.css'

/**
 * No contact form. The shop has no one sitting on an inbox — a form would collect
 * enquiries nobody answers. Phone and WhatsApp go straight to the counter.
 */
const channels = [
  {
    key: 'phone',
    label: 'Call the shop',
    value: business.phone,
    href: business.phoneHref,
    note: 'Fastest answer during opening hours',
    icon: (
      <path
        d="M9 5.5c.6 2 .2 2.8-.7 3.5-.6.5-.7 1 0 2.1a13 13 0 0 0 4.6 4.6c1.1.7 1.6.6 2.1 0 .7-.9 1.5-1.3 3.5-.7 1.4.4 2 .9 2 2v2.2c0 1.2-1 2.1-2.2 2A17.5 17.5 0 0 1 3.3 5.7C3.2 4.5 4.1 3.5 5.3 3.5h2.2c1.1 0 1.6.6 2 2Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    key: 'whatsapp',
    label: 'Message on WhatsApp',
    // The mobile, not the landline — see the note on `whatsapp` in data/business.ts.
    value: business.mobile,
    href: `https://wa.me/${business.whatsapp}`,
    note: 'Send a photo of the item, get a price',
    icon: (
      <>
        <path
          d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M9.4 8.6c.4 1.2.2 1.4-.2 1.9-.3.4-.3.7 0 1.2a7 7 0 0 0 3.1 3.1c.5.3.8.3 1.2 0 .5-.4.7-.6 1.9-.2"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
      </>
    ),
  },
  {
    key: 'email',
    label: 'Email us',
    value: business.email,
    href: `mailto:${business.email}`,
    note: 'For account and trade enquiries',
    icon: (
      <>
        <rect
          x="3"
          y="5.5"
          width="18"
          height="13"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.3"
          fill="none"
        />
        <path
          d="m3.6 7 7.5 5.5c.5.4 1.3.4 1.8 0L20.4 7"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
      </>
    ),
  },
]

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation(0.12)

  return (
    <section id="contact" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className={`${styles.head} reveal reveal-up ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">Get in touch</span>
          <h2 className={styles.title}>
            Talk to a person,
            <br />
            not a <em>form</em>
          </h2>
          <p className={styles.lede}>
            Unsure whether something can be cleaned or altered? Ask — we&rsquo;ll tell you
            straight, including when the answer is no.
          </p>
        </div>

        <div className={styles.grid}>
          {channels.map((c, i) => (
            <a
              key={c.key}
              href={c.href}
              {...(c.key === 'whatsapp'
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className={`${styles.card} reveal reveal-up ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 110}ms` }}
            >
              <span className={styles.icon}>
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  {c.icon}
                </svg>
              </span>
              <span className={styles.label}>{c.label}</span>
              <span className={styles.value}>{c.value}</span>
              <span className={styles.note}>{c.note}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
