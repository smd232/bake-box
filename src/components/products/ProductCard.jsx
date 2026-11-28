function ProductCard(props) {
  return (
    <div className="card">
      <h3>{props.name}</h3>
      <p className="price">Rs {props.price}</p>
    </div>
  )
}

export default ProductCard