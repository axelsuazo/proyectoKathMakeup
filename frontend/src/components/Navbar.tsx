import { Link } from "react-router-dom";
import type { User } from "../types/types";

function Navbar({ user, onLogout, cartCount }: { user: User | null; onLogout: () => void; cartCount: number }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Kath Makeup</Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav me-auto">
          <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/orders">Mis Pedidos</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/favorites">Favoritos</Link></li>
        </ul>
        <div className="d-flex">
          <Link className="btn btn-outline-light me-2 position-relative" to="/cart">
            Carrito <span className="badge bg-danger">{cartCount}</span>
          </Link>
          {user ? (
            <>
              <span className="text-light me-3 d-flex align-items-center">Hola, {user.name}</span>
              <button className="btn btn-outline-light" onClick={onLogout}>Salir</button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light me-2" to="/login">Login</Link>
              <Link className="btn btn-light" to="/register">Registro</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;