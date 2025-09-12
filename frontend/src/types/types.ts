// aquí guardamos los tipos para toda la app, para que React no se queje con TypeScript

// tipo para un producto de maquillaje
export interface Product {
  id: number;          // identificador único
  name: string;        // nombre del producto
  price: number;       // precio
  image?: string;      // imagen opcional
  description?: string; // descripción opcional
}

// tipo para el usuario logueado
export interface User {
  id: number;
  name: string;
  email: string;
}
