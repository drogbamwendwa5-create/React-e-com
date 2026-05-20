import { Link } from 'react-router-dom'
import heroImg from '../assets/mall1.webp'

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow">Curated everyday goods</p>
          <h1>Upgrade your space with pieces that work beautifully.</h1>
          <p>
            Shop practical home, desk, travel, and wellness essentials selected
            for calm routines and lasting quality.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/products">
              Shop Products
            </Link>
            <Link className="button secondary" to="/about">
              Our Story
            </Link>
          </div>
        </div>

        <div className="hero-feature">
          <img src={heroImg} alt="Curated home and lifestyle products" />
          <div className="hero-feature-row">
            <div>
              <h2>New Season Edit</h2>
              <p>Fresh utility pieces for home and work.</p>
            </div>
            <strong>$24+</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
