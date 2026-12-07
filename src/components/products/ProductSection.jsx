import { useState } from 'react'
import ProductCard from './ProductCard'
import { products } from '../../data/products.js'

function ProductSection() {
  // 1. search state, starts as an empty string
  const [search, setSearch] = useState('')

  // 2. computed list (not state): only products whose name contains the search text
  const shown = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section id="shop">
      <h2 className="section-title">Fresh from the oven</h2>

      {/* 3. controlled input: value comes from state, typing updates state */}
      <input
        className="search"
        placeholder="Search bakes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 4. empty message when nothing matches */}
      {shown.length === 0 ? (
        <p className="empty-msg">No products match</p>
      ) : (
        <div className="row">
          {shown.map((product) => (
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
      )}
    </section>
  )
}

export default ProductSection