import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink className="brand" to="/">
          <span className="brand-mark">E</span>
          <span>Everly</span>
        </NavLink>

        <nav className="nav" aria-label="Primary navigation">
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>
          <NavLink className="nav-link" to="/products">
            Products
          </NavLink>
          <NavLink className="nav-link" to="/about">
            About
          </NavLink>
          <NavLink className="nav-link" to="/contact">
            Contact
          </NavLink>
        </nav>

        <div className="header-actions">
          <NavLink className="nav-link cart-link" to="/cart">
            Cart <span className="cart-count">2</span>
          </NavLink>
          <NavLink className="button secondary" to="/login">
            Login
          </NavLink>
        </div>
      </div>
    </header>
  )
}

export default Navbar
