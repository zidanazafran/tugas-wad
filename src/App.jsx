import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import FlashSalePage from './pages/FlashSalePage'
import WishlistPage from './pages/WishlistPage'
import CartPage from './pages/CartPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      padding: '1.5rem',
      fontFamily: 'sans-serif'
    }}>
      <header style={{ marginBottom: '1rem' }}>
        <h1>☕ KopiKita E-Commerce</h1>
      </header>

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/flashsale" element={<FlashSalePage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
    </div>
  )
}