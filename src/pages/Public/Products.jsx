import PageHeader from '../../components/PageHeader.jsx'
import ProductCard from '../../components/ProductCard.jsx'
import linenImg from '../../assets/linen.webp'
import archlampImg from '../../assets/archlamp1.webp'
import cubeImg from '../../assets/cube1.webp'
import diffuserImg from '../../assets/difuser1.webp'
import cablekitImg from '../../assets/cablekit1.webp'
import throwImg from '../../assets/cottonthrow1.webp'

function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="Products"
        text="Browse a hard-coded product grid with simple cards, prices, and detail links."
      />

      <section className="section">
        <div className="container product-grid">
          <ProductCard
            image={linenImg}
            name="Modular Linen Organizer"
            price="$48"
            category="Home"
            description="Stackable storage with soft dividers for shelves and closets."
          />
          <ProductCard
            image={archlampImg}
            name="Arc Desk Lamp"
            price="$86"
            category="Tech"
            description="A dimmable aluminum lamp with warm and cool settings."
          />
          <ProductCard
            image={cubeImg}
            name="Weekender Packing Cubes"
            price="$38"
            category="Travel"
            description="Compressible cubes that keep short trips organized."
          />
          <ProductCard
            image={diffuserImg}
            name="Ceramic Focus Diffuser"
            price="$64"
            category="Wellness"
            description="A quiet ceramic diffuser for work blocks and evenings."
          />
          <ProductCard
            image={cablekitImg}
            name="Magnetic Cable Kit"
            price="$29"
            category="Tech"
            description="Braided cables and magnetic clips for cleaner charging."
          />
          <ProductCard
            image={throwImg}
            name="Woven Cotton Throw"
            price="$72"
            category="Home"
            description="A textured throw sized for sofas, chairs, and bedding."
          />
        </div>
      </section>
    </>
  )
}

export default Products
