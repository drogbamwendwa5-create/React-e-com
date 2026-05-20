import PageHeader from '../../components/PageHeader.jsx'

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Built for everyday ease"
        text="Everly is a small ecommerce concept focused on useful, well-designed essentials for home, work, travel, and rest."
      />

      <section className="section story-band">
        <div className="container story-layout">
          <div className="story-image" aria-hidden="true"></div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2>We choose products that earn their place.</h2>
            <p>
              The store is designed around a simple idea: everyday items should
              be practical, durable, and good to look at. Each product category
              supports a routine, from keeping a desk tidy to making travel less
              chaotic.
            </p>
            <p>
              This project uses hard-coded page content and reusable visual
              components to create a clean ecommerce front end.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container values-grid">
          <article className="value-card">
            <h3>Curated selection</h3>
            <p>Fewer choices, better products, clearer shopping decisions.</p>
          </article>
          <article className="value-card">
            <h3>Simple design</h3>
            <p>Pages stay focused on product information and easy navigation.</p>
          </article>
          <article className="value-card">
            <h3>Friendly support</h3>
            <p>Helpful contact paths and straightforward customer messaging.</p>
          </article>
        </div>
      </section>
    </>
  )
}

export default About
