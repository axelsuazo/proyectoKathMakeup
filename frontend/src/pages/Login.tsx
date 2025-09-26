import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

interface LoginProps {
  onLogin: (token: string, u: any) => void;
}

// Usen variable de entorno para no hardcodear la url
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password });

      // 👉 Guardar token y usuario en localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      onLogin(res.data.token, res.data.user);
      navigate("/");
    } catch (err: any) {
      // 👉 Manejo más claro de errores
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Error al conectar con el servidor. Intente de nuevo.");
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="text-center">Iniciar Sesión</h1>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tucorreo@gmail.com"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Introduce tu contraseña"
              required
            />
          </div>
          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Entrar
            </button>
          </div>

          <div className="register-link">
            ¿No tienes cuenta? <a href="/register">Regístrate aquí</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
