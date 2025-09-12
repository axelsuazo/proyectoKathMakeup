import React from "react";
import type { Product } from "../types/types";
import "../styles/Favorites.css";

interface FavoritesProps {
  favorites: Product[];
  addToCart: (p: Product) => void;
}

// página de favoritos
const Favorites: React.FC<FavoritesProps> = ({ favorites, addToCart }) => {
  return (
    <div className="favorites-container">
      <h1>Favoritos</h1>
      {favorites.length === 0 ? (
        <p>No tienes productos en favoritos</p>
      ) : (
        <ul>
          {favorites.map((p) => (
            <li key={p.id}>
              {p.name} - L {p.price} 
              <button onClick={() => addToCart(p)}>Agregar al carrito</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Favorites;
