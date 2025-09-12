import React from "react";
import  type { Product, User } from "../types/types";
import "../styles/Cart.css";

interface CartProps {
  cart: Product[];
  user: User | null;
}

// página del carrito que muestra productos agregados
const Cart: React.FC<CartProps> = ({ cart, user }) => {
  return (
    <div className="cart-container">
      <h1>Carrito</h1>
      {user ? <p>Usuario: {user.name}</p> : <p>No has iniciado sesión</p>}
      {cart.length === 0 ? (
        <p>No hay productos en el carrito</p>
      ) : (
        <ul>
          {cart.map((p) => (
            <li key={p.id}>
              {p.name} - L {p.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;
