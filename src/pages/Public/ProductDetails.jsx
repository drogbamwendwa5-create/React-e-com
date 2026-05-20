import Button from '../../components/Button.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import heroImg from '../../assets/hero.png'
import { Link } from 'react-router-dom'

function ProductDetails() {
  return (
    <>
      <PageHeader
        eyebrow="Product details"
        title="Modular Linen Organizer"
        text="A static product details page with visual-only purchasing controls."
      />

      <section className="section">
        <div className="container details-grid">
          <div className="details-media">
            <img src={heroImg} alt="Modular Linen Organizer" />
          </div>

          <div className="details-copy">
            <span className="tag">Home Essentials</span>
            <h1>Modular Linen Organizer</h1>
            <p className="price">$48</p>
            <p>
              This stackable organizer keeps shelves, entryways, and closets
              calm. Soft dividers make it easy to separate linens, accessories,
              and small everyday goods without adding visual noise.
            </p>

            <div className="details-actions">
              <Button>Add to Cart</Button>
              <Link className="button secondary" to="/cart">
                View Cart
              </Link>
            </div>

            <ul className="spec-list">
              <li>
                <span>Category</span>
                <strong>Home Essentials</strong>
              </li>
              <li>
                <span>Material</span>
                <strong>Recycled cotton blend</strong>
              </li>
              <li>
                <span>Includes</span>
                <strong>Three removable dividers</strong>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default ProductDetails
