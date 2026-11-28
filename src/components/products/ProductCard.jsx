import Badge from './Badge'

function ProductCard(props) {
  return (
    <div className="card">
      <img
        className={props.inStock ? 'card-img' : 'card-img faded'}
        src={props.image}
        alt={props.name}
      />
      {!props.inStock && <Badge text="Sold out" />}
      <h3>{props.name}</h3>
      <p className="price">Rs {props.price}</p>

      {props.inStock && props.left < 5 && (
        <p className="low-stock">Only {props.left} left!</p>
      )}

      {props.inStock ? (
        <button className="buy-btn">Add to box</button>
      ) : (
        <button className="buy-btn" disabled>Unavailable</button>
      )}
    </div>
  )
}

export default ProductCard