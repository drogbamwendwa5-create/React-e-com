import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-column">
          <Link className="brand" to="/">
            <span className="brand-mark">E</span>
            <span>Everly</span>
          </Link>
          <p>
            A simple ecommerce experience for useful, good-looking products made
            for everyday routines.
          </p>
        </div>

        <div className="footer-column">
          <h3>Shop</h3>
          <Link to="/products">All products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
        </div>

        <div className="footer-column">
          <h3>Company</h3>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <a href="mailto:support@example.com">support@example.com</a>
          <a href="tel:+15550140">+1 555 0140</a>
          <span>Mon-Fri, 9am-6pm</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>Copyright 2026 Everly. All rights reserved.</span>
        <span>Secure checkout • Fast shipping • Easy returns</span>
      </div>
    </footer>
  )
}

export default Footer
