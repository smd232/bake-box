import { useState } from "react";
import "./StarRating.css";

// Step 1: normal array, never changes
const stars = [1, 2, 3, 4, 5];

function StarRating() {
  // Step 2: number state starting at 0
  const [rating, setRating] = useState(0);

  return (
    <div>
      <h2>Rate us</h2>

      {/* Steps 3 and 4: map one button per number */}
      <div className="stars">
        {stars.map((n) => (
          <button key={n} onClick={() => setRating(n)}>
            {n <= rating ? "★" : "☆"}
          </button>
        ))}
      </div>

      {/* Step 5: message depends on rating */}
      <p className="rating-text">
        {rating === 0
          ? "Tap a star to rate"
          : "You rated " + rating + " of 5"}
      </p>

      {/* Step 6: Clear only when rating is more than 0 */}
      {rating > 0 && <button className="clear-btn" onClick={() => setRating(0)}>Clear</button>}
    </div>
  );
}

export default StarRating;