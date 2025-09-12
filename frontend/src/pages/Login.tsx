import React, { useState } from "react";
import type { User } from "../types/types";
import "../styles/Login.css";

interface LoginProps {
  onLogin: (u: User) => void;
}

// página de login
const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // al enviar el form creamos un usuario ficticio
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fakeUser: User = { id: 1, name: "Cliente", email };
    onLogin(fakeUser);
  };

  return (
    <div className="login-container">
      <h1>Iniciar Sesión</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
};

export default Login;
