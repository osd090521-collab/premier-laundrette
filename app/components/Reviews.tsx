import styles from './Reviews.module.css'

export default function Reviews() {
  return (
    <section id="reviews" className={styles.reviews}>
      <div className="container">
        <h2>Trusted by Our Customers</h2>

        <div className={styles.ratingCard}>
          <div className={styles.stars}>
            <span className={styles.starIcon}>⭐</span>
            <span className={styles.starIcon}>⭐</span>
            <span className={styles.starIcon}>⭐</span>
            <span className={styles.starIcon}>⭐</span>
            <span className={styles.starIcon}>⭐</span>
          </div>
          <div className={styles.rating}>5.0 out of 5</div>
          <div className={styles.count}>Based on 10+ verified reviews</div>

          <p className={styles.testimonial}>
            "Excellent service. Very friendly staff and they really care about your clothes. Never had an issue with the quality of work."
          </p>

          <a href="https://www.google.com/maps/place/Premier+Laundrette+%26+Dry+Cleaning" target="_blank" rel="noopener noreferrer" className={styles.cta}>
            Read More Reviews on Google →
          </a>

          <div className={styles.leaveReview}>
            <p>Have you used our service?</p>
            <a href="https://www.google.com/maps/place/Premier+Laundrette+%26+Dry+Cleaning" target="_blank" rel="noopener noreferrer" className={styles.reviewCta}>
              Leave a Review
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
