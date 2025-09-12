import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "bootstrap/dist/css/bootstrap.min.css"; // importamos bootstrap para no sufrir con el css
import "./styles/index.css"; // estilos globales

// este archivo es básicamente el que arranca toda la app
// le dice a React que monte la app dentro del div con id="root" en index.html
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
