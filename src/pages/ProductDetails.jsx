import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products.js'

function ProductDetails({ onAddToCart }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <section className="empty-state">
        <h1>Product not found</h1>
        <p>The product you are looking for is not available.</p>
        <Link to="/products" className="hero-button">
          Back to Products
        </Link>
      </section>
    )
  } 

  return (
    <section className="details-page">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-content">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="details-description">{product.description}</p>
        <p className="details-price">${product.price.toFixed(2)}</p>
        <div className="details-actions">
          <button type="button" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
          <Link to="/products" className="secondary-button">
            Back to Products
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;