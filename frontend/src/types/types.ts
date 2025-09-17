export interface Product {
    id: number;
    name: string;
    price: number;
    image?: string;
    description?: string;
    category_name?: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    is_admin?: boolean;
}

export interface CartItem {
    id: number;
    product_id: number;
    name: string;
    price: number;
    quantity: number;
}