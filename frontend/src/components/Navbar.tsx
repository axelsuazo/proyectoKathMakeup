import React, { useState } from "react";
import { Link } from "react-router-dom";
import type { User } from "../types/types";
import "../styles/Navbar.css";

function Navbar({
  user,
  onLogout,
  cartCount,
}: {
  user: User | null;
  onLogout: () => void;
  cartCount: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="left">
            <span>📞 +504 xxxx-xxxx</span>
            <span> | </span>
            <a href="mailto:info@example.com">KathMakeupEjemplo@gmail.com</a>
          </div>
          <div className="right">
            <span></span>
          </div>
        </div>
      </div>

      <div className="nav-main container">
        <div className="brand">
          <Link to="/" className="brand-link">
            <img src="/Imagenes1/Logo_Kat.png" alt="Kath Makeup" className="brand-logo" />
            <span className="brand-text">Kath Makeup</span>
          </Link>
        </div>

        <nav className={`navlinks ${open ? "open" : ""}`}>
          <Link to="/">Inicio</Link>
          <Link to="/about">Acerca de</Link>
          <Link to="/product/1">Tienda</Link>
          <Link to="/orders">Mis Pedidos</Link>
          <Link to="/favorites">Favoritos</Link>
        </nav>

        <div className="nav-actions">
          <Link to="/cart" className="cart-btn" aria-label="Carrito">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartCount}</span>
          </Link>

          {user ? (
            <div className="user-block">
              <span className="hello">Hola, {user.name}</span>
              <button className="btn-ghost" onClick={onLogout}>
                Salir
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="link-ghost">Iniciar Sesion</Link>
              <Link to="/register" className="btn-primary">Registrarse</Link>
            </div>
          )}

          <button
            className={`hamburger ${open ? "is-active" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
