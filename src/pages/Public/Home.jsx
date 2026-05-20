import CategoryCard from '../../components/CategoryCard.jsx'
import HeroSection from '../../components/Hero.jsx'
import ProductCard from '../../components/ProductCard.jsx'
import archlamp from '../../assets/archlamp1.webp'
import diffuser from '../../assets/difuser1.webp'
import linenimage from '../../assets/linen.webp'

function Home() {
  return (
    <>
      <HeroSection />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Featured products</p>
              <h2>Popular this week</h2>
            </div>
          </div>

          <div className="product-grid">
            <ProductCard
              image={linenimage}
              name="Modular Linen Organizer"
              price="$48"
              category="Home"
              description="Stackable storage with soft dividers for shelves and closets."
            />
            <ProductCard
              image={archlamp}
              name="Arc Desk Lamp"
              price="$86"
              category="Tech"
              description="A dimmable aluminum lamp with warm and cool settings."
            />
            <ProductCard
              image={diffuser}
              name="Diffuser and Humidifier"
              price="$38"
              category="Travel"
              description="Compressible cubes that keep short trips organized."
            />
          </div>
        </div>
      </section>

      <section className="section story-band">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Categories</p>
              <h2>Shop by routine</h2>
            </div>
          </div>

          <div className="category-grid">
            <CategoryCard
              icon="HE"
              title="Home Essentials"
              text="Storage, textiles, and simple daily upgrades."
            />
            <CategoryCard
              icon="DT"
              title="Desk Tech"
              text="Chargers, lamps, stands, and focus tools."
            />
            <CategoryCard
              icon="TG"
              title="Travel Gear"
              text="Compact organizers for weekends and long hauls."
            />
            <CategoryCard
              icon="WE"
              title="Wellness"
              text="Quiet products for focus, rest, and recovery."
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Why choose us</p>
              <h2>Useful details, no clutter</h2>
            </div>
          </div>

          <div className="values-grid">
            <article className="value-card">
              <h3>Quality first</h3>
              <p>
                Every item is selected for durable materials, clean design, and
                repeat everyday use.
              </p>
            </article>
            <article className="value-card">
              <h3>Fast delivery</h3>
              <p>
                Orders are packed quickly and shipped with clear tracking from
                cart to doorstep.
              </p>
            </article>
            <article className="value-card">
              <h3>Easy returns</h3>
              <p>
                Simple return support keeps shopping low-pressure and
                straightforward.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
