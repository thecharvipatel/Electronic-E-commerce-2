import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderItem } from '../../models/models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container fade-in">
        <h1>Shopping Cart</h1>
        
        <div class="cart-layout" *ngIf="items.length > 0; else emptyCart">
            <div class="cart-items">
                <div class="cart-item glass" *ngFor="let item of items">
                    <img [src]="formatImageUrl(item.image)" [alt]="item.name">
                    <div class="item-info">
                        <h3>{{ item.name }}</h3>
                        <p class="price">₹{{ item.price }}</p>
                    </div>
                    <div class="item-qty">
                        <button (click)="updateQty(item, -1)">-</button>
                        <span>{{ item.qty }}</span>
                        <button (click)="updateQty(item, 1)">+</button>
                    </div>
                    <button class="remove-btn" (click)="removeItem(item.product)">🗑️</button>
                </div>
            </div>

            <div class="cart-summary glass">
                <h3>Order Summary</h3>
                <div class="summary-row">
                    <span>Items ({{ totalQty }})</span>
                    <span>₹{{ totalPrice }}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div class="summary-row total">
                    <span>Total</span>
                    <span>₹{{ totalPrice }}</span>
                </div>
                <button class="btn btn-primary btn-lg w-100" (click)="checkout()">Proceed to Checkout</button>
            </div>
        </div>

        <ng-template #emptyCart>
            <div class="empty-state">
                <p>Your cart is empty.</p>
                <a routerLink="/shop" class="btn btn-outline">Start Shopping</a>
            </div>
        </ng-template>
    </div>
  `,
  styles: [`
    h1 { margin-bottom: 3rem; }
    .cart-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 3rem; align-items: start; }
    
    .cart-items { display: flex; flex-direction: column; gap: 1.5rem; }
    .cart-item { 
        display: grid; grid-template-columns: 100px 1fr auto auto; gap: 2rem; 
        align-items: center; padding: 1.5rem; border-radius: 1rem;
    }
    .cart-item img { width: 100px; height: 100px; object-fit: contain; }
    .item-info h3 { font-size: 1.125rem; margin-bottom: 0.5rem; }
    .item-info .price { color: var(--primary); font-weight: 700; }
    
    .item-qty { display: flex; align-items: center; gap: 1rem; }
    .item-qty button { font-size: 1.25rem; font-weight: 600; }
    .item-qty span { font-weight: 600; min-width: 20px; text-align: center; }
    
    .remove-btn { font-size: 1.25rem; opacity: 0.6; }
    .remove-btn:hover { opacity: 1; color: var(--danger); }

    .cart-summary { padding: 2rem; border-radius: 1rem; }
    .cart-summary h3 { margin-bottom: 2rem; }
    .summary-row { display: flex; justify-content: space-between; margin-bottom: 1.25rem; color: var(--secondary); }
    .summary-row.total { 
        border-top: 1px solid var(--gray-200); padding-top: 1.5rem; 
        font-weight: 700; color: var(--dark); font-size: 1.25rem; margin-top: 0.5rem;
    }
    .w-100 { width: 100%; margin-top: 1.5rem; }

    @media (max-width: 992px) {
        .cart-layout { grid-template-columns: 1fr; }
    }
    @media (max-width: 576px) {
        .cart-item { grid-template-columns: 1fr; text-align: center; justify-items: center; }
    }
  `]
})
export class CartComponent implements OnInit {
  items: OrderItem[] = [];
  totalQty: number = 0;
  totalPrice: number = 0;

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(items => {
        this.items = items;
        this.totalQty = items.reduce((acc, item) => acc + item.qty, 0);
        this.totalPrice = items.reduce((acc, item) => acc + item.qty * item.price, 0);
    });
  }

  updateQty(item: OrderItem, n: number) {
    const newQty = item.qty + n;
    if (newQty >= 1) {
        this.cartService.addToCart({ ...item, qty: newQty });
    }
  }

  removeItem(id: string) {
    this.cartService.removeFromCart(id);
  }

  checkout() {
    this.router.navigate(['/checkout']);
  }

  formatImageUrl(url: string): string {
      if (!url) return '';
      if (url.startsWith('http')) return url;
      if (url.startsWith('/uploads')) return 'http://localhost:5000' + url;
      if (url.includes('assets\\products\\') || url.includes('assets/products/')) {
          const parts = url.replace(/\\/g, '/').split('assets/products/');
          return 'assets/products/' + parts[parts.length - 1];
      }
      return url;
  }
}
