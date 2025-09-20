import React from "react";
import type { Product } from "../types/types";
import "../styles/Home.css";
import ProductCard from "../components/ProductCard";

interface HomeProps {
  addToCart: (p: Product) => void;
  toggleFavorite: (p: Product) => void;
}

const sampleProducts: Product[] = [
  { id: 1, name: "Base Implecable", price: 180.0, image: "https://images.unsplash.com/photo-1595992401637-1a7a5a6f0e1e?auto=format&fit=crop&w=800&q=60" },
  { id: 2, name: "Fundacion Premium", price: 150.0, image: "https://images.unsplash.com/photo-1585238342026-55f17c8e8b17?auto=format&fit=crop&w=800&q=60" },
  { id: 3, name: "Fundacion Activa", price: 120.0, image: "https://images.unsplash.com/photo-1600180758890-8d20a5c2f3c2?auto=format&fit=crop&w=800&q=60" },
  { id: 4, name: "Brillo Labial Liquido", price: 95.0, image: "https://images.unsplash.com/photo-1585238342268-9b2d9b8b7b1c?auto=format&fit=crop&w=800&q=60" },
  { id: 5, name: "Lapiz Labial Satinado", price: 85.0, image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=60" },
  { id: 6, name: "Golden Eyeshadow", price: 70.0, image: "https://images.unsplash.com/photo-1575936123452-b67c3203c357?auto=format&fit=crop&w=800&q=60" },
];

const categories = [
  { id: "lips", title: "Lips Gloss", image: "https://images.unsplash.com/photo-1585238342055-8a7f6b3f2b8b?auto=format&fit=crop&w=400&q=60" },
  { id: "moisturizer", title: "Moisturizer", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=60" },
  { id: "eyeliner", title: "Eyeliner", image: "https://images.unsplash.com/photo-1556228453-3a1b6d2a4c3a?auto=format&fit=crop&w=400&q=60" },
  { id: "serum", title: "Serum", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=60" },
  { id: "cleanser", title: "Cleanser", image: "https://images.unsplash.com/photo-1542131596-2b1d3c45c6e6?auto=format&fit=crop&w=400&q=60" },
  { id: "perfume", title: "Perfume", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=60" },
];

const Home: React.FC<HomeProps> = ({ addToCart, toggleFavorite }) => {
  return (
    <div className="home-landing">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-left">
            <h2>Las Mejores Marcas</h2>
            <h1>Belleza impecable para una piel sana</h1>
            <p className="lead">
              Descubre productos de maquillaje y cuidado de la piel seleccionados para ti.
            </p>
            <div className="hero-ctas">
              <a href="#products" className="btn-primary large">Comprar ahora</a>
              <a href="/about" className="btn-ghost">Leer mas</a>
            </div>
          </div>
          <div className="hero-right">
            <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=70" alt="Hero" />
          </div>
        </div>
      </section>

      <section className="categories container">
        <h2 className="section-title">Comprar por categoria</h2>
        <div className="cats-grid">
          {categories.map(c => (
            <div key={c.id} className="cat">
              <img src={c.image} alt={c.title} />
              <span>{c.title}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="products container">
        <h2 className="section-title">Productos mas buscados</h2>

        <div className="products-grid">
          {sampleProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
