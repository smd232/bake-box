import { useState } from 'react'
import Badge from './Badge'

function ProductCard(props) {
  // Step 2: quantity
  const [qty, setQty] = useState(1)

  // Step 3: sold out (starting value comes from the prop)
  const [soldOut, setSoldOut] = useState(!props.inStock)

  // Step 5: details
  const [showDetails, setShowDetails] = useState(false)

  // Step 6: like
  const [liked, setLiked] = useState(false)

  return (
    <div className="card">
      <img
        className={soldOut ? 'card-img faded' : 'card-img'}
        src={props.image}
        alt={props.name}
      />

      {/* Step 3: badge */}
      {soldOut && <Badge text="Sold out" />}

      {/* Step 6: name + heart */}
      <h3>
        {props.name}{' '}
        <span className="heart" onClick={() => setLiked(!liked)}>
          {liked ? '♥' : '♡'}
        </span>
      </h3>

      <p className="price">Rs {props.price}</p>

      {/* Step 7: only N left (not when sold out) */}
      {!soldOut && props.left < 5 && (
        <p className="low-stock">Only {props.left} left!</p>
      )}

      {/* Step 2 + 3: hidden when sold out */}
      {!soldOut && (
        <>
          <div className="qty">
            <button onClick={() => setQty(qty - 1)} disabled={qty === 1}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <p>Line total: Rs {props.price * qty}</p>
        </>
      )}

      {/* Steps 4 and 5: buttons */}
      <div className="card-bottom">
        <button className="buy-btn" onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? 'Hide details' : 'Show details'}
        </button>

        {showDetails && <p className="desc">{props.description}</p>}

        <button className="buy-btn" onClick={() => setSoldOut(!soldOut)}>
          {soldOut ? 'Back in stock' : 'Mark as sold out'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard