import { useMemo, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Cart from './pages/Cart.jsx'
import Home from './pages/Home.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Products from './pages/Products.jsx'
import './App.css'
import Login from './pages/Login.jsx'


function App() {
  const[cart , setCart] = useState([])
  
  return (
    <>
      <Navbar  />
      <main>
        <Routes>
          <Route path="/" element={<Home  />} />
          <Route path="/products" element={<Products  />} />
          <Route
            path="/products/:id"
            element={<ProductDetails/>}
          />
          <Route
            path="/cart"
            element={
              <Cart
               
              />
            }
          />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>


    </>
  )
}

export default App


  

  








      
      




  
  