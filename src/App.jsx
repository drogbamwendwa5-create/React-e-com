import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/footer.jsx'
import Navbar from './components/navbar.jsx'
import About from './pages/Public/About.jsx'
import Contact from './pages/Public/Contacts.jsx'
import Home from './pages/Public/Home.jsx'
import ProductDetails from './pages/Public/ProductDetails.jsx'
import Products from './pages/Public/Products.jsx'
import Cart from './pages/Shopping/Cart.jsx'
import Checkout from './pages/Shopping/Checkout.jsx'
import Login from './pages/authorization/Login.jsx'
import Signup from './pages/authorization/Signup.jsx'
import NotFound from './pages/Utility/NotFound.jsx'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contacts" element={<Navigate to="/contact" replace />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
