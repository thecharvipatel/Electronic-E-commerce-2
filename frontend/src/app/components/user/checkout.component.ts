import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Order, OrderItem } from '../../models/models';

declare var paypal: any;

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container fade-in">
        <h1>Checkout</h1>

        <div class="checkout-layout">
            <div class="checkout-main">
                <div class="step glass">
                    <h3>1. Shipping Address</h3>
                    <form #shippingForm="ngForm">
                        <div class="form-group">
                            <label>Address</label>
                            <input type="text" [(ngModel)]="shippingAddress.address" name="address" required>
                        </div>
                        <div class="grid">
                            <div class="form-group">
                                <label>City</label>
                                <input type="text" [(ngModel)]="shippingAddress.city" name="city" required>
                            </div>
                            <div class="form-group">
                                <label>Postal Code</label>
                                <input type="text" [(ngModel)]="shippingAddress.postalCode" name="postalCode" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Country</label>
                            <input type="text" [(ngModel)]="shippingAddress.country" name="country" required>
                        </div>
                    </form>
                </div>

                <div class="step glass">
                    <h3>2. Payment Method</h3>
                    <div class="payment-options">
                        <label class="payment-option">
                            <input type="radio" name="payment" value="PayPal" [(ngModel)]="paymentMethod">
                            <span class="radio-custom"></span>
                            <span>PayPal or Credit Card</span>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="payment" value="COD" [(ngModel)]="paymentMethod">
                            <span class="radio-custom"></span>
                            <span>Cash on Delivery (COD)</span>
                        </label>
                    </div>
                </div>

                <div class="step glass" *ngIf="paymentMethod === 'PayPal'">
                    <h3>3. Complete Payment</h3>
                    <div id="paypal-button-container"></div>
                </div>

                <div class="step glass" *ngIf="paymentMethod === 'COD'">
                    <h3>3. Confirm Order</h3>
                    <button class="btn btn-primary btn-lg w-100" (click)="placeOrder()">Place Order</button>
                </div>
            </div>

            <aside class="checkout-summary glass">
                <h3>Order Summary</h3>
                <div class="summary-items">
                    <div class="item" *ngFor="let item of items">
                        <span>{{ item.qty }}x {{ item.name }}</span>
                        <span>₹{{ item.qty * item.price }}</span>
                    </div>
                </div>
                <div class="summary-details">
                    <div class="row"><span>Subtotal</span><span>₹{{ subtotal }}</span></div>
                    <div class="row"><span>Shipping</span><span>₹{{ shippingPrice }}</span></div>
                    <div class="row total"><span>Total</span><span>₹{{ totalPrice }}</span></div>
                </div>
            </aside>
        </div>
    </div>
  `,
  styles: [`
    .checkout-layout { display: grid; grid-template-columns: 1fr 350px; gap: 3rem; }
    .step { padding: 2.5rem; border-radius: 1rem; margin-bottom: 2rem; }
    .step h3 { margin-bottom: 2rem; border-bottom: 1px solid var(--gray-200); padding-bottom: 1rem; }
    
    .form-group { margin-bottom: 1.5rem; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; font-size: 0.875rem; }
    input { width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--gray-200); border-radius: 0.5rem; }

    .payment-options { display: flex; flex-direction: column; gap: 1.5rem; }
    .payment-option { 
        display: flex; align-items: center; gap: 1rem; cursor: pointer; padding: 1rem; 
        border: 1px solid var(--gray-200); border-radius: 0.75rem; transition: var(--transition);
    }
    .payment-option:hover { border-color: var(--primary); background: var(--gray-100); }
    
    .checkout-summary { padding: 2rem; border-radius: 1rem; height: fit-content; position: sticky; top: 100px; }
    .summary-items { margin-bottom: 2rem; padding-bottom: 2rem; border-bottom: 1px solid var(--gray-200); }
    .summary-items .item { display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 0.75rem; color: var(--secondary); }
    .summary-details .row { display: flex; justify-content: space-between; margin-bottom: 1rem; }
    .summary-details .total { margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--gray-200); font-weight: 700; font-size: 1.25rem; }
    
    #paypal-button-container { margin-top: 2rem; }
    .w-100 { width: 100%; }

    @media (max-width: 992px) { .checkout-layout { grid-template-columns: 1fr; } .checkout-summary { position: static; } }
  `]
})
export class CheckoutComponent implements OnInit {
  items: OrderItem[] = [];
  shippingAddress = { address: '', city: '', postalCode: '', country: '' };
  paymentMethod = 'PayPal';
  subtotal = 0;
  shippingPrice = 0;
  totalPrice = 0;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.items = this.cartService.cartValue;
    if (this.items.length === 0) {
        this.router.navigate(['/cart']);
        return;
    }
    this.calculatePrices();
    if (!this.authService.userValue) {
        this.router.navigate(['/login']);
    }

    // Load PayPal script dynamically if it doesn't exist
    if (this.paymentMethod === 'PayPal') {
        this.loadPayPalScript();
    }
  }

  calculatePrices() {
    this.subtotal = this.items.reduce((acc, item) => acc + item.price * item.qty, 0);
    this.shippingPrice = this.subtotal > 1000 ? 0 : 100;
    this.totalPrice = this.subtotal + this.shippingPrice;
  }

  loadPayPalScript() {
      // In a real app, you would fetch the client ID from the backend
      const script = document.createElement('script');
      script.src = `https://www.paypal.com/sdk/js?client-id=sb&currency=INR`;
      script.onload = () => this.renderPayPalButton();
      document.body.appendChild(script);
  }

  renderPayPalButton() {
     if (typeof paypal !== 'undefined') {
        paypal.Buttons({
            createOrder: (data: any, actions: any) => {
                return actions.order.create({
                    purchase_units: [{
                        amount: { value: this.totalPrice.toString() }
                    }]
                });
            },
            onApprove: async (data: any, actions: any) => {
                const order = await actions.order.capture();
                this.placeOrder(order);
            }
        }).render('#paypal-button-container');
     }
  }

  placeOrder(paymentResult?: any) {
    const order: Order = {
        orderItems: this.items,
        shippingAddress: this.shippingAddress,
        paymentMethod: this.paymentMethod,
        taxPrice: 0,
        shippingPrice: this.shippingPrice,
        totalPrice: this.totalPrice,
    };

    this.orderService.createOrder(order).subscribe(res => {
        if (paymentResult && res._id) {
            this.orderService.payOrder(res._id, paymentResult).subscribe(() => {
                this.finishOrder(res._id!);
            });
        } else if (res._id) {
            this.finishOrder(res._id);
        }
    });
  }

  finishOrder(orderId: string) {
      this.cartService.clearCart();
      this.router.navigate(['/order-tracking', orderId]);
  }
}
