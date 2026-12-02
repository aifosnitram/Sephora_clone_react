import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import Category from './pages/Category.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'

// App only decides which page answers which URL; each page does the work.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/categoria/:slug" element={<Category />} />
      <Route path="/producto/:categoria/:id" element={<Product />} />
      <Route path="/carrito" element={<Cart />} />
    </Routes>
  )
}

export default App
