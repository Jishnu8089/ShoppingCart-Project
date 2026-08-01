import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

function Home({ onAddToCart }) {
  const featuredProducts = products.filter((product) => product.featured)

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">New Trends  for everyday living</p>
          <h1>Shop useful  for goods with a cart that keeps up.</h1>
          <p>
            Browse curated products, open the details you care about, and manage quantities
            instantly from the cart.
          </p>
          <Link to="/products" className="hero-button">
            View Products
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Featured</p>
          <h2>Popular Products</h2>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
