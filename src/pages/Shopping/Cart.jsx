import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader.jsx'
import heroImg from '../../assets/hero.png'
import viteImg from '../../assets/vite.svg'

function Cart() {
  return (
    <>
      <PageHeader
        eyebrow="Shopping cart"
        title="Your Cart"
        text="A static cart page with visual-only quantity fields, remove buttons, and an order summary."
      />

      <section className="section">
        <div className="container cart-layout">
          <div className="cart-list">
            <article className="cart-item">
              <img src={heroImg} alt="Modular Linen Organizer" />
              <div>
                <h3>Modular Linen Organizer</h3>
                <p className="muted">Home Essentials</p>
                <div className="cart-item-meta">
                  <span className="price">$48</span>
                  <label className="mini-field">
                    Qty
                    <input type="number" min="1" defaultValue="1" />
                  </label>
                </div>
              </div>
              <div className="cart-item-actions">
                <button className="icon-button" type="button" aria-label="Remove item">
                  X
                </button>
              </div>
            </article>

            <article className="cart-item">
              <img src={viteImg} alt="Arc Desk Lamp" />
              <div>
                <h3>Arc Desk Lamp</h3>
                <p className="muted">Desk Tech</p>
                <div className="cart-item-meta">
                  <span className="price">$86</span>
                  <label className="mini-field">
                    Qty
                    <input type="number" min="1" defaultValue="1" />
                  </label>
                </div>
              </div>
              <div className="cart-item-actions">
                <button className="icon-button" type="button" aria-label="Remove item">
                  X
                </button>
              </div>
            </article>
          </div>

          <aside className="summary-card">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>$134</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>$8</strong>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <strong>$11</strong>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <strong>$153</strong>
            </div>
            <Link className="button full" to="/checkout">
              Checkout
            </Link>
          </aside>
        </div>
      </section>
    </>
  )
}

export default Cart
