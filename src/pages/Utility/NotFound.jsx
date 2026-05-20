import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>
          The page you are looking for does not exist in this static ecommerce
          demo.
        </p>
        <div className="hero-actions center">
          <Link className="button" to="/">
            Go Home
          </Link>
          <Link className="button secondary" to="/products">
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound
