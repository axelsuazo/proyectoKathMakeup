import { Link } from "react-router-dom";
import type { User } from "../types/types";

// barra de navegación para moverse entre páginas
function Navbar({ user, onLogout }: { user: User | null; onLogout: () => void }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Kath Makeup</Link>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/cart">Carrito</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/favorites">Favoritos</Link></li>
        </ul>
        <div className="d-flex">
          {user ? (
            <>
              <span className="text-light me-3">Hola, {user.name}</span>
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
