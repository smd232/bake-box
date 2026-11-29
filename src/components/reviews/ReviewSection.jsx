import ReviewCard from './ReviewCard'
import { reviews } from '../../data/reviews.js'

function ReviewSection() {
  if (reviews.length === 0) {
    return (
      <section id="reviews">
        <h2 className="section-title">What students say</h2>
        <p className="empty-msg">No reviews yet. Be the first!</p>
      </section>
    )
  }

  let total = 0
  for (let i = 0; i < reviews.length; i++) {
    total = total + reviews[i].rating
  }
  const average = total / reviews.length

  return (
    <section id="reviews">
      <h2 className="section-title">What cutomers say</h2>
      <p className="average">Average rating: {average.toFixed(1)}</p>

      <div className="review-row">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            name={review.name}
            rating={review.rating}
            comment={review.comment}
          />
        ))}
      </div>
    </section>
  )
}

export default ReviewSection