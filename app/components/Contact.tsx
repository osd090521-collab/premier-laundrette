'use client'

import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:premierlaundrette@gmail.com?subject=Inquiry from ${encodeURIComponent(formState.name)}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)}`
    window.location.href = mailtoLink
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <h2>Get in Touch</h2>
        <p className={styles.intro}>Have a question? Need a quote? We're here to help.</p>

        <div className={styles.grid}>
          <div className={styles.formBox}>
            <h3>Send us a Message</h3>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  inputMode="email"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  rows={5}
                />
              </div>

              <button type="submit" className={styles.submit}>
                Send Message
              </button>

              {submitted && (
                <div className={styles.success} role="alert">
                  Thank you! We'll be in touch soon.
                </div>
              )}
            </form>
          </div>

          <div className={styles.quickContact}>
            <h3>Quick Contact</h3>

            <div className={styles.contactMethod}>
              <strong>Call Us</strong>
              <a href="tel:02085603120">020 8560 3120</a>
              <p className={styles.note}>Mon-Sat 9AM-7PM, Sun 10AM-5PM</p>
            </div>

            <div className={styles.contactMethod}>
              <strong>Email Us</strong>
              <a href="mailto:premierlaundrette@gmail.com">premierlaundrette@gmail.com</a>
              <p className={styles.note}>We typically reply within 2 hours</p>
            </div>

            <div className={styles.contactMethod}>
              <strong>Visit Us</strong>
              <p>161a Thornbury Rd<br />Osterley, Isleworth<br />TW7 4QG</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
