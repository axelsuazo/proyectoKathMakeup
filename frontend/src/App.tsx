import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Navbar from "./components/Navbar";
import "./styles/App.css";
import type { Product, User } from "./types/types";

// aquí controlamos toda la lógica principal: usuario, carrito y favoritos
function App() {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);

  // cuando carga la app buscamos si ya había usuario guardado
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // loguear usuario
  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem("user", JSON.stringify(u));
  };

  // cerrar sesión
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // agregar producto al carrito
  const addToCart = (p: Product) => {
    setCart([...cart, p]);
  };

  // agregar o quitar de favoritos
  const toggleFavorite = (p: Product) => {
    if (favorites.find((f) => f.id === p.id)) {
      setFavorites(favorites.filter((f) => f.id !== p.id));
    } else {
      setFavorites([...favorites, p]);
    }
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route
          path="/"
          element={<Home addToCart={addToCart} toggleFavorite={toggleFavorite} />}
        />
        <Route path="/about" element={<About />} />
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />}
        />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart cart={cart} user={user} />} />
        <Route
          path="/favorites"
          element={<Favorites favorites={favorites} addToCart={addToCart} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
