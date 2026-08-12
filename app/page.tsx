import Header from './components/Header'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import Reviews from './components/Reviews'
import Services from './components/Services'
import Gallery from './components/Gallery'
import ReviewCTA from './components/ReviewCTA'
import Hours from './components/Hours'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <Hero />
      <div id="main-content">
        <TrustStrip />
        <Reviews />
        <Services />
        <Gallery />
        <ReviewCTA />
        <Hours />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
