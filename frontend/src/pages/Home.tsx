import React from "react";
import type { Product } from "../types/types";
import "../styles/Home.css";

// definimos props para que TS sepa que espera funciones
interface HomeProps {
  addToCart: (p: Product) => void;
  toggleFavorite: (p: Product) => void;
}

// página principal donde podrías listar productos
const Home: React.FC<HomeProps> = ({ addToCart, toggleFavorite }) => {
  // por ahora usamos productos de prueba
  const sampleProducts: Product[] = [
    { id: 1, name: "Labial Rosa", price: 150 },
    { id: 2, name: "Base Líquida", price: 320 },
  ];

  return (
    <div className="home-container">
      <h1>Bienvenido a Kath Makeup</h1>
      <p>Explora nuestros productos y encuentra lo que más te guste.</p>

      <div className="product-list">
        {sampleProducts.map((p) => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>L {p.price}</p>
            <button onClick={() => addToCart(p)}>Agregar al carrito</button>
            <button onClick={() => toggleFavorite(p)}>❤️</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
