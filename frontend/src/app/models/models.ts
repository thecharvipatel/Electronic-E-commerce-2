export interface User {
    _id: string;
    name: string;
    email: string;
    isAdmin: boolean;
    token?: string;
}

export interface Category {
    _id: string;
    name: string;
    description?: string;
}

export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    category: Category | string;
    image: string;
    stock: number;
}

export interface OrderItem {
    product: string;
    name: string;
    image: string;
    price: number;
    qty: number;
}

export interface ShippingAddress {
    address: string;
    city: string;
    postalCode: string;
    country: string;
}

export interface Order {
    _id?: string;
    user?: string;
    orderItems: OrderItem[];
    shippingAddress: ShippingAddress;
    paymentMethod: string;
    taxPrice: number;
    shippingPrice: number;
    totalPrice: number;
    isPaid?: boolean;
    isDelivered?: boolean;
    status?: string;
    createdAt?: string;
}
