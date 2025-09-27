// frontend/src/pages/Cart.tsx
import React, { useMemo } from "react";
import "../styles/Cart.css";

type CartItem = {
  product_id: number | string;
  name: string;
  image_url?: string | null;
  price: number | string | null;
  quantity: number | string | null;
};

interface CartProps {
  cart: CartItem[];
  handleRemove: (productId: number) => void;
  onUpdateQty?: (productId: number, qty: number) => void; // opcional si luego quieres actualizar cantidades
}

const formatMoney = (n: number) => `L ${n.toFixed(2)}`;

const normalizeNumber = (v: unknown, fallback = 0): number => {
  if (v === null || v === undefined) return fallback;
  const num = Number(v);
  return Number.isFinite(num) ? num : fallback;
};

const Cart: React.FC<CartProps> = ({ cart = [], handleRemove, onUpdateQty }) => {
  // Normalizamos los ítems (price y quantity como Number siempre)
  const items = useMemo(() => {
    return (cart || []).map((it) => {
      const price = normalizeNumber(it.price, 0);
      const quantity = normalizeNumber(it.quantity, 0);
      return {
        ...it,
        price,
        quantity,
        lineTotal: price * quantity,
      };
    });
  }, [cart]);

  const total = useMemo(
    () => items.reduce((acc, it) => acc + (it.lineTotal || 0), 0),
    [items]
  );

  if (!items.length) {
    return (
      <div className="cart-page">
        <h2>Mi Carrito</h2>
        <div className="cart-empty">
          <p>Tu carrito está vacío.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Mi Carrito</h2>

      <div className="cart-list">
        {items.map((item) => {
          const pid =
            typeof item.product_id === "string"
              ? Number(item.product_id)
              : item.product_id;

          return (
            <div key={String(item.product_id)} className="cart-row">
              <div className="cart-row-media">
                <img
                  src={
                    item.image_url ||
                    "https://via.placeholder.com/120x120?text=Producto"
                  }
                  alt={item.name}
                  className="cart-img"
                />
              </div>

              <div className="cart-row-info">
                <h4 className="cart-name">{item.name}</h4>
                <div className="cart-meta">
                  <span className="cart-price">
                    Precio: {formatMoney(item.price as number)}
                  </span>
                  <span className="cart-qty">Cantidad: {item.quantity}</span>
                  <span className="cart-subtotal">
                    Subtotal: {formatMoney(item.lineTotal as number)}
                  </span>
                </div>
              </div>

              <div className="cart-row-actions">
                {onUpdateQty && (
                  <div className="qty-actions">
                    <button
                      className="btn"
                      onClick={() =>
                        onUpdateQty(pid, Math.max(1, (item.quantity as number) - 1))
                      }
                      aria-label="Disminuir cantidad"
                    >
                      −
                    </button>
                    <button
                      className="btn"
                      onClick={() => onUpdateQty(pid, (item.quantity as number) + 1)}
                      aria-label="Aumentar cantidad"
                    >
                      +
                    </button>
                  </div>
                )}
                <button className="btn btn-danger" onClick={() => handleRemove(pid)}>
                  Quitar
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Total</span>
          <strong>{formatMoney(total)}</strong>
        </div>
        <button className="btn btn-primary" onClick={() => (window.location.href = "https://wa.me/50488887777")}>
          Proceder al pago via WhatsApp
        </button>
      </div>
    </div>
  );
};

export default Cart;
