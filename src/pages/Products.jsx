import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

function Products({ onAddToCart }) {
  return (
    <section className="section">
      <div className="section-heading">
        <p className="eyebrow">Catalog</p>
        <h1>All Products</h1>
        <p>Choose a product, view details, or add it straight to your cart.</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}

export default Products;
