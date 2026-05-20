import { Link } from 'react-router-dom'

function CategoryCard({ icon, title, text }) {
  return (
    <Link className="category-card" to="/products">
      <span className="category-icon">{icon}</span>
      <span>
        <h3>{title}</h3>
        <p>{text}</p>
      </span>
    </Link>
  )
}

export default CategoryCard
