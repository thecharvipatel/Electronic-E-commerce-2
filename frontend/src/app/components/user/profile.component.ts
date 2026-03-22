import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';
import { User, Order } from '../../models/models';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container fade-in" *ngIf="user">
        <h1>User Profile</h1>
        
        <div class="profile-layout">
            <div class="user-info glass">
                <h3>Account Details</h3>
                <div class="detail">
                    <label>Name</label>
                    <p>{{ user.name }}</p>
                </div>
                <div class="detail">
                    <label>Email</label>
                    <p>{{ user.email }}</p>
                </div>
                <div class="detail">
                    <label>Account Type</label>
                    <p class="badge">{{ user.isAdmin ? 'Administrator' : 'Customer' }}</p>
                </div>
            </div>

            <div class="order-history">
                <h3>Order History</h3>
                <div class="orders-list" *ngIf="orders.length > 0; else noOrders">
                    <div class="order-card glass" *ngFor="let order of orders">
                        <div class="order-header">
                            <div>
                                <p class="label">ORDER ID</p>
                                <p class="val">{{ order._id }}</p>
                            </div>
                            <div>
                                <p class="label">DATE</p>
                                <p class="val">{{ order.createdAt | date:'mediumDate' }}</p>
                            </div>
                            <div>
                                <p class="label">TOTAL</p>
                                <p class="val">₹{{ order.totalPrice }}</p>
                            </div>
                            <a [routerLink]="['/order-tracking', order._id]" class="btn btn-outline btn-sm">Track</a>
                        </div>
                    </div>
                </div>
                <ng-template #noOrders>
                    <div class="empty glass">
                        <p>You haven't placed any orders yet.</p>
                        <a routerLink="/shop" class="btn btn-primary">Start Shopping</a>
                    </div>
                </ng-template>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .profile-layout { display: grid; grid-template-columns: 350px 1fr; gap: 3rem; align-items: start; }
    
    .user-info { padding: 2.5rem; border-radius: 1.5rem; }
    .user-info h3 { margin-bottom: 2rem; }
    .detail { margin-bottom: 1.5rem; }
    .detail label { display: block; font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; margin-bottom: 0.25rem; }
    .detail p { font-size: 1.125rem; font-weight: 500; }
    
    .order-history h3 { margin-bottom: 2rem; }
    .orders-list { display: flex; flex-direction: column; gap: 1.5rem; }
    .order-card { padding: 1.5rem; border-radius: 1rem; }
    .order-header { display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 2rem; align-items: center; }
    .label { font-size: 0.625rem; color: var(--secondary); letter-spacing: 1px; margin-bottom: 0.25rem; }
    .val { font-size: 0.875rem; font-weight: 600; }
    
    .empty { padding: 4rem; text-align: center; border-radius: 1.5rem; }
    .empty p { margin-bottom: 1.5rem; color: var(--secondary); }

    .badge { 
        display: inline-block; padding: 0.25rem 0.75rem; background: var(--primary); 
        color: white; border-radius: 2rem; font-size: 0.75rem; 
    }

    @media (max-width: 992px) { .profile-layout { grid-template-columns: 1fr; } }
  `]
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  orders: Order[] = [];

  constructor(private authService: AuthService, private orderService: OrderService) {}

  ngOnInit() {
    this.authService.user.subscribe(u => {
        this.user = u;
        if (u) {
            this.orderService.getMyOrders().subscribe(o => this.orders = o);
        }
    });
  }
}
