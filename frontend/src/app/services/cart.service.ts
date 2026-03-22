import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { OrderItem } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems: OrderItem[] = [];
    private cartSubject = new BehaviorSubject<OrderItem[]>([]);
    public cart$ = this.cartSubject.asObservable();

    constructor() {
        const storedCart = localStorage.getItem('electroCart');
        if (storedCart) {
            this.cartItems = JSON.parse(storedCart);
            this.cartSubject.next(this.cartItems);
        }
    }

    addToCart(item: OrderItem) {
        const existItem = this.cartItems.find(x => x.product === item.product);
        if (existItem) {
            this.cartItems = this.cartItems.map(x => x.product === existItem.product ? item : x);
        } else {
            this.cartItems.push(item);
        }
        this.updateCart();
    }

    removeFromCart(productId: string) {
        this.cartItems = this.cartItems.filter(x => x.product !== productId);
        this.updateCart();
    }

    clearCart() {
        this.cartItems = [];
        this.updateCart();
    }

    private updateCart() {
        localStorage.setItem('electroCart', JSON.stringify(this.cartItems));
        this.cartSubject.next(this.cartItems);
    }

    get cartValue() {
        return this.cartItems;
    }
}
