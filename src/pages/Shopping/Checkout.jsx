import Button from '../../components/Button.jsx'
import InputField from '../../components/InputField.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import heroImg from '../../assets/hero.png'
import viteImg from '../../assets/vite.svg'

function Checkout() {
  return (
    <>
      <PageHeader
        eyebrow="Checkout"
        title="Complete your order"
        text="A static checkout page with shipping fields, an order summary, and a success message."
      />

      <section className="section">
        <div className="container checkout-grid">
          <form className="checkout-panel">
            <h2>Shipping Details</h2>
            <div className="form-grid">
              <InputField label="Full name" placeholder="Jane Smith" />
              <InputField label="Email" type="email" placeholder="jane@example.com" />
              <label className="field full">
                <span>Address</span>
                <textarea placeholder="123 Market Street, Apt 4"></textarea>
              </label>
              <InputField label="City" placeholder="San Francisco" />
              <InputField label="Postal code" placeholder="94103" />
            </div>
            <Button type="submit">Place Order</Button>
            <p className="success-message">
              Success message: your sample order is ready to place.
            </p>
          </form>

          <aside className="order-card">
            <h2>Order Summary</h2>
            <div className="order-items">
              <div className="order-item">
                <img src={heroImg} alt="Modular Linen Organizer" />
                <span>Modular Linen Organizer</span>
                <strong>$48</strong>
              </div>
              <div className="order-item">
                <img src={viteImg} alt="Arc Desk Lamp" />
                <span>Arc Desk Lamp</span>
                <strong>$86</strong>
              </div>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <strong>$134</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>$8</strong>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <strong>$142</strong>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

export default Checkout
