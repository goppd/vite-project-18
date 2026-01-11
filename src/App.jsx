import './App.css'
import React from 'react'
import Header from './components/header'
import { Routes, Route } from 'react-router-dom'
import Footer from './components/footer'
import Main from './components/main'
import Cart from './pages/cart'
import Contacts from './pages/contacts'

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
