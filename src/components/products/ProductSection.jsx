import ProductCard from './ProductCard'

function ProductSection({ products }) {
  return (
    <section id="shop">
      <h2 className="section-title">Fresh from the oven</h2>
      <div className="row">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            left={product.left}
            image={product.image}
            description={product.description}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductSection