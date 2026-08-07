import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchProducts } from "../features/products/productThunk";
import { useSelector } from "react-redux";

import { selectFilteredProducts } from "../features/products/productSelectors";

function Home({ onAddToCart }) {
const dispatch = useDispatch();

useEffect(() => {
  dispatch(fetchProducts());
}, [dispatch]);


const filteredProducts = useSelector(selectFilteredProducts);

if (loading) {
  return <h2>Loading products...</h2>;
}

if (error) {
  return <h2>Error: {error}</h2>;
}

  // const featuredProducts = products.filter((product) => product.featured)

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
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
