import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Orders.css";

interface Order {
  id: number;
  total: number;
  status: string;
  created_at: string;
}

// 👉 Usa variable de entorno en vez de hardcodear
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Debes iniciar sesión para ver tus pedidos.");
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${API_URL}/orders`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(res.data);
      } catch (err) {
        setError("Error al cargar tus pedidos.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div>Cargando pedidos...</div>;
  if (error) return <div className="alert alert-danger text-center">{error}</div>;

  return (
    <div className="orders-container">
      <h1 className="text-center my-4">Mis Pedidos</h1>
      {orders.length === 0 ? (
        <div className="alert alert-info text-center">
          Aún no has realizado ningún pedido.
        </div>
      ) : (
        <ul className="list-group">
          {orders.map(order => (
            <li
              key={order.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <h5 className="mb-1">Pedido #{order.id}</h5>
                <p className="mb-1">
                  Fecha: {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="mb-1 fw-bold">Total: L. {order.total.toFixed(2)}</p>
                <span
                  className={`badge rounded-pill bg-${
                    order.status === "pending" ? "warning" : "success"
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Orders;
