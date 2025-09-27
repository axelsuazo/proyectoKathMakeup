// frontend/src/pages/SingleProduct.tsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/SingleProduct.css";

type RawProduct = {
  id: number | string;
  name: string;
  description?: string | null;
  image_url?: string | null;
  price: number | string | null;
  stock?: number | string | null;
  category_id?: number | string | null;
  category_name?: string | null;
};

type Product = {
  id: number;
  name: string;
  description?: string | null;
  image_url?: string | null;
  price: number;
  stock?: number | null;
  category_id?: number | null;
  category_name?: string | null;
};

interface SingleProductProps {
  // acepta tu addToCart que retorna Promise<void>
  addToCart: (productId: number, qty?: number) => void | Promise<void>;
  // hacer favorita desde esta vista es opcional; si no se pasa, no se muestra el botón
  toggleFavorite?: (p: Product) => void;
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const toNum = (v: unknown, d = 0): number => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

const SingleProduct: React.FC<SingleProductProps> = ({ addToCart, toggleFavorite }) => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [raw, setRaw] = useState<RawProduct | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");
    axios
      .get(`${API_URL}/products/${id}`)
      .then((res) => {
        if (!alive) return;
        const data = res.data?.product ?? res.data; // soporta { product } o objeto directo
        setRaw(data);
      })
      .catch((err) => {
        if (!alive) return;
        console.error(err);
        setError(err?.response?.data?.error || "No se pudo cargar el producto");
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [id]);

  const product: Product | null = useMemo(() => {
    if (!raw) return null;
    return {
      id: typeof raw.id === "string" ? Number(raw.id) : raw.id,
      name: raw.name,
      description: raw.description ?? null,
      image_url: raw.image_url ?? (raw as any).image ?? null,
      price: toNum(raw.price, 0),
      stock: raw.stock !== undefined ? toNum(raw.stock, 0) : null,
      category_id:
        raw.category_id !== undefined && raw.category_id !== null
          ? toNum(raw.category_id, null as any)
          : null,
      category_name: raw.category_name ?? null,
    };
  }, [raw]);

  if (loading) {
    return (
      <div className="single-product-page">
        <p>Cargando producto…</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="single-product-page">
        <p className="alert">{error || "Producto no encontrado"}</p>
      </div>
    );
  }

  const handleAdd = () => addToCart(product.id, 1);
  const handleFav = () => toggleFavorite && toggleFavorite(product);

  return (
    <div className="single-product-page">
      <div className="product-card">
        <div className="product-media">
          <img
            src={product.image_url || "https://via.placeholder.com/480x360?text=Producto"}
            alt={product.name}
          />
        </div>
        <div className="product-info">
          <h2>{product.name}</h2>
          <p className="product-price">Precio: L {product.price.toFixed(2)}</p>
          {product.description && <p className="product-desc">{product.description}</p>}
          {product.stock !== null && product.stock !== undefined && (
            <p className="product-stock">Stock: {product.stock}</p>
          )}

          <div className="product-actions">
            <button className="btn btn-primary" onClick={handleAdd}>
              Agregar al carrito
            </button>
            {toggleFavorite && (
              <button className="btn btn-outline" onClick={handleFav}>
                ❤️ Favorito
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;

