import React from "react";
import { Link } from "react-router-dom";
import type { CartItem } from "../types/types";
import "../styles/Cart.css";
import axios from "axios";

interface CartProps {
  cart: CartItem[];
  handleRemove: (id: number) => void;
}

// Usar variable de entorno en lugar de localhost fijo
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const Cart: React.FC<CartProps> = ({ cart, handleRemove }) => {
  const calculateTotal = () => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  const handleCheckout = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Debes iniciar sesión para finalizar la compra.");
      return;
    }
    try {
      const res = await axios.get(`${API_URL}/checkout`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.waUrl) {
        window.open(res.data.waUrl, "_blank");
      }
    } catch (err) {
      console.error("Error al finalizar la compra:", err);
      alert("Error al finalizar la compra. Por favor, intente de nuevo.");
    }
  };

  return (
    <div className="cart-container">
      <h1 className="text-center my-4">Tu Carrito de Compras</h1>
      {cart.length === 0 ? (
        <p className="text-center">
          No hay productos en el carrito. <Link to="/">¡Explora nuestros productos!</Link>
        </p>
      ) : (
        <div className="row">
          <div className="col-md-8">
            <ul className="list-group">
              {cart.map((item) => (
                <li
                  key={item.id} // usar siempre el mismo id
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <h5>{item.name}</h5>
                    <p className="mb-1">Cantidad: {item.quantity}</p>
                    <p className="mb-0">Precio: L. {item.price.toFixed(2)}</p>
                  </div>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleRemove(item.id)}
                  >
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-4">
            <div className="card mt-3 mt-md-0">
              <div className="card-body">
                <h5 className="card-title">Resumen de Compra</h5>
                <p>
                  Total: <span className="fw-bold">L. {calculateTotal()}</span>
                </p>
                <div className="d-grid gap-2">
                  <button className="btn btn-success" onClick={handleCheckout}>
                    Finalizar Compra (WhatsApp)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
