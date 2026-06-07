import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Profile from './pages/Profile.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Cart from './pages/Cart.jsx'
import AddProduct from './pages/AddProduct.jsx'
import Home from './pages/Home.jsx'
import Navbar from "./components/Navbar.jsx"

export default function App() {
  return (
    <div className="h-screen">
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path='/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path='/cart' element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path='/add-product' element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
      </Routes> 
    </div>
  )
}
