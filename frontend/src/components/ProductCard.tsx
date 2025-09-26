import React from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types/types";
import "../styles/ProductCard.css";

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
  toggleFavorite: (product: Product) => void;
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const ProductCard: React.FC<ProductCardProps> = ({ product, addToCart, toggleFavorite }) => {
  //resolvi imagen desde backend
  const imageUrl =
    product.image && /^https?:\/\//i.test(product.image)
      ? product.image
      : product.image
      ? `${API_URL.replace("/api", "")}/${product.image}`
      : "/placeholder-product.png";

  return (
    <div className="card product-card">
      <Link to={`/product/${product.id}`} className="img-wrap">
        <img src={imageUrl} className="card-img-top" alt={product.name} />
      </Link>
      <div className="card-body">
        <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
          <h5 className="card-title">{product.name}</h5>
        </Link>
        <p className="card-text">L. {product.price.toFixed(2)}</p>
        <div className="d-flex justify-content-between align-items-center">
          <button className="btn btn-primary" onClick={() => addToCart(product)}>
            Añadir al carrito
          </button>
          <button className="btn btn-link fav-btn" onClick={() => toggleFavorite(product)}>
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
