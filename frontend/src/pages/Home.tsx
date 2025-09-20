import React from "react";
import type { Product } from "../types/types";
import "../styles/Home.css";
import ProductCard from "../components/ProductCard";

interface HomeProps {
  addToCart: (p: Product) => void;
  toggleFavorite: (p: Product) => void;
}

const sampleProducts: Product[] = [
  { id: 1, name: "Blush e iluminador she", price: 50.00, image: "https://firebasestorage.googleapis.com/v0/b/rnfirebaseinventory.appspot.com/o/products%2F72820a29-2785-4741-9476-5e5e8c3b61d6?alt=media&token=901ad0a5-3f0b-4fa8-b4ef-2054179e7b0b" },
  { id: 2, name: "Corrector en barra concelear stick ushas", price: 45.00, image: "https://firebasestorage.googleapis.com/v0/b/rnfirebaseinventory.appspot.com/o/products%2F92655c0f-c953-4931-a30f-e122ead5a2a6?alt=media&token=67b28cad-898a-4cd1-85a0-b4922e56c7e9" },
  { id: 3, name: "Encrespadora Celavi", price: 50.00, image: "https://firebasestorage.googleapis.com/v0/b/rnfirebaseinventory.appspot.com/o/products%2Fad00437d-2212-4be5-bd5a-f2bc4c5e90ef?alt=media&token=ca469a0f-b6ed-48c4-9b3d-513b689d10c5" },
  { id: 4, name: "Sombras hongos frutales", price: 240.00, image: "https://firebasestorage.googleapis.com/v0/b/rnfirebaseinventory.appspot.com/o/products%2Fda251387-cbe8-450b-bc50-cfd76bad5de0?alt=media&token=2a48fc04-cd8e-4018-a93d-efb2294e82d5" },
  { id: 5, name: "Sombras mediana ushas", price: 130.00, image: "https://firebasestorage.googleapis.com/v0/b/rnfirebaseinventory.appspot.com/o/products%2F954357d0-e3af-4a4b-a3ce-6c49b243043d?alt=media&token=740ef834-c320-46dd-bf4d-6ebb3c6ba6b9" },
  { id: 6, name: "Base febble 24h matte", price: 110.00, image: "https://firebasestorage.googleapis.com/v0/b/rnfirebaseinventory.appspot.com/o/products%2Fcf355819-bf3f-4d71-884a-9c7514e61c5b?alt=media&token=4f45e688-db27-4364-a8e7-4b62b79274ff" },
];

const categories = [
  { id: "cat1", title: "Blush e Iluminadores", image: "/Imagenes1/Blush_y_Iluminadores/Blush_y_Iluminadores_Categoria.png" },
  { id: "cat2", title: "Productos Corporales", image: "/Imagenes1/Productos_Corporales/Productos_Corporales_Categoria.png" },
  { id: "cat3", title: "Labiales", image: "/Imagenes1/Labiales/Labiales_Categoria.png" },
  { id: "cat4", title: "Pestanas y Encrespadoras", image: "/Imagenes1/Pestañas_y_Encrespadoras/Pestañas_y_Encrespadoras_Categoria.png" },
  { id: "cat5", title: "Para cejas", image: "/Imagenes1/Productos_para_Cejas/Productos_para_Cejas_Categoria.png" },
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
        <h2 className="section-title">Categorias más buscadas</h2>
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
