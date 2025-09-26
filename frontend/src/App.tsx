import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Navbar from "./components/Navbar";
import SingleProduct from "./pages/SingleProduct";
import Orders from "./pages/Orders";
import "./styles/App.css";
import type { Product, User, CartItem } from "./types/types";

// 👉 Usa variable de entorno
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      axios
        .get(`${API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${savedToken}` },
        })
        .then((response) => {
          setUser(response.data.user);
          fetchCart(savedToken);
        })
        .catch(() => {
          localStorage.removeItem("token");
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const fetchCart = async (token: string) => {
    try {
      const res = await axios.get(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(res.data);
    } catch (err) {
      console.error("Error fetching cart", err);
    }
  };

  const handleLogin = (token: string, u: User) => {
    localStorage.setItem("token", token);
    setUser(u);
    fetchCart(token);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setCart([]);
    setFavorites([]);
  };

  const addToCart = async (product: Product) => {
    if (!user) {
      alert("Debes iniciar sesión para agregar productos al carrito.");
      return;
    }
    const token = localStorage.getItem("token");
    try {
      await axios.post(
        `${API_URL}/cart/add`,
        { product_id: product.id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCart(token!);
      alert("Producto añadido al carrito!");
    } catch (err) {
      console.error("Error adding to cart", err);
      alert("Error al añadir producto.");
    }
  };

  const handleRemoveFromCart = async (productId: number) => {
    if (!user) return;
    const token = localStorage.getItem("token");
    try {
      await axios.post(
        `${API_URL}/cart/remove`,
        { product_id: productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchCart(token!);
    } catch (err) {
      console.error("Error removing from cart", err);
    }
  };

  const toggleFavorite = (p: Product) => {
    if (favorites.find((f) => f.id === p.id)) {
      setFavorites(favorites.filter((f) => f.id !== p.id));
    } else {
      setFavorites([...favorites, p]);
    }
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} cartCount={cart.length} />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} toggleFavorite={toggleFavorite} />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/product/:id" element={<SingleProduct addToCart={addToCart} toggleFavorite={toggleFavorite} />} />
          <Route path="/cart" element={<Cart cart={cart} handleRemove={handleRemoveFromCart} />} />
          <Route path="/favorites" element={<Favorites favorites={favorites} addToCart={addToCart} />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
