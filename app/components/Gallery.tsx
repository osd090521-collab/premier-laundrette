'use client'

import { photos } from '../data/business'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import styles from './Gallery.module.css'

/**
 * Tiles cycle through three entrances rather than one. A mosaic where every tile
 * arrives the same way reads mechanical; alternating direction and a focus-pull
 * makes the grid assemble itself as you scroll.
 */
const entrances = ['reveal-left', 'reveal-blur', 'reveal-right']

export default function Gallery() {
  const { ref, isVisible } = useScrollAnimation(0.06)

  return (
    <section id="gallery" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className={`${styles.head} reveal reveal-wipe ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">Inside the shop</span>
          <h2 className={styles.title}>
            A proper laundrette,
            <br />
            kept <em>properly</em>
          </h2>
        </div>

        {/* Every image is a real photo of this shop — no stock, no staging. */}
        <div className={styles.grid}>
          {photos.map((p, i) => (
            <figure
              key={p.src}
              className={`${styles.tile} ${styles[`tile${i}`] ?? ''} reveal ${
                entrances[i % entrances.length]
              } ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <img src={p.src} alt={p.alt} loading="lazy" width={800} height={600} />
              <figcaption className={styles.caption}>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
