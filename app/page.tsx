'use client'

import { useState } from 'react'
import styles from './page.module.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Hours from './components/Hours'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <Hero />
      <div id="main-content">
        <Services />
        <Hours />
        <Reviews />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
