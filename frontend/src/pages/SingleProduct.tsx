import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import type { Product } from "../types/types";

// 👉 Usa variable de entorno en vez de hardcodear
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

interface SingleProductProps {
  addToCart: (product: Product) => void;
  toggleFavorite: (product: Product) => void;
}

const SingleProduct: React.FC<SingleProductProps> = ({ addToCart, toggleFavorite }) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${API_URL}/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError("Producto no encontrado.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center mt-5">Cargando producto...</div>;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;
  if (!product) return null;

  // 👉 Manejo correcto de imagen (si es URL absoluta, úsala, si no, concáténala con la API)
  const imageUrl = product.image?.startsWith("http")
    ? product.image
    : `${API_URL.replace("/api", "")}/${product.image}`;

  return (
    <div className="row mt-5">
      <div className="col-md-6">
        <img src={imageUrl} alt={product.name} className="img-fluid rounded shadow" />
      </div>
      <div className="col-md-6 d-flex flex-column justify-content-center">
        <h1>{product.name}</h1>
        <p className="text-muted">{product.category_name}</p>
        <p className="lead">L. {product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-primary btn-lg" onClick={() => addToCart(product)}>Añadir al carrito</button>
          <button className="btn btn-outline-danger btn-lg" onClick={() => toggleFavorite(product)}> Favorito</button>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
