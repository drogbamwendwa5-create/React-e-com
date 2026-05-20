import { Link } from 'react-router-dom'

function ProductCard({ image, name, price, category, description }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={image} alt={name} />
      </div>
      <div className="product-body">
        <div className="product-meta">
          <span className="tag">{category}</span>
          <span className="rating">4.8</span>
        </div>
        <h3>{name}</h3>
        <p className="product-description">{description}</p>
        <div className="price-row">
          <span className="price">{price}</span>
          <Link className="button secondary" to="/products/linen-organizer">
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
