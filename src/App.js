import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Products from './Pages/Products';
import ProductDetails from './Pages/ProductDetails';
import Blog from './Pages/Blog';
import Contact from './Pages/Contact';
import Cart from './Pages/Cart'; 

function App() {
  const [cart, setCart] = useState([]);

 
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="App">
      <Navbar cart={cart} />

      <Routes>
        <Route path="/" element={<Home />} /> {/* ✅ ADD THIS */}
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>

      <Footer /> 
    </div>
  );
}

export default App;