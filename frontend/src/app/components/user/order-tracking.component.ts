import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/models';

@Component({
  selector: 'app-order-tracking',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container fade-in" *ngIf="order">
        <div class="tracking-header">
            <h1>Order Tracking</h1>
            <p>Order ID: <span>{{ order._id }}</span></p>
        </div>

        <div class="tracking-layout">
            <div class="status-box glass">
                <div class="status-steps">
                    <div class="step" [class.completed]="order.status !== 'Cancelled'">
                        <div class="icon">📦</div>
                        <div class="label">Order Placed</div>
                        <div class="date">{{ order.createdAt | date:'short' }}</div>
                    </div>
                    <div class="step" [class.completed]="order.isPaid">
                        <div class="icon">💳</div>
                        <div class="label">Payment Received</div>
                        <div class="date" *ngIf="order.isPaid">{{ order.createdAt | date:'short' }}</div>
                    </div>
                    <div class="step" [class.completed]="order.isDelivered">
                        <div class="icon">🚚</div>
                        <div class="label">Dispatched</div>
                    </div>
                    <div class="step" [class.completed]="order.isDelivered">
                        <div class="icon">🏠</div>
                        <div class="label">Delivered</div>
                    </div>
                </div>
            </div>

            <div class="order-details glass">
                <h3>Order Summary</h3>
                <div class="items">
                    <div class="item" *ngFor="let item of order.orderItems">
                        <img [src]="item.image" [alt]="item.name">
                        <div class="info">
                            <p class="name">{{ item.name }}</p>
                            <p class="price">{{ item.qty }} x ₹{{ item.price }}</p>
                        </div>
                    </div>
                </div>
                <div class="summary">
                    <div class="row"><span>Status</span><span class="badge" [class.success]="order.isDelivered">{{ order.status }}</span></div>
                    <div class="row"><span>Payment</span><span class="badge" [class.success]="order.isPaid">{{ order.isPaid ? 'Paid' : 'Pending' }}</span></div>
                    <div class="row total"><span>Total Amount</span><span>₹{{ order.totalPrice }}</span></div>
                </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .tracking-header { text-align: center; margin-bottom: 4rem; }
    .tracking-header span { color: var(--primary); font-weight: 600; }
    
    .tracking-layout { display: grid; grid-template-columns: 1fr 350px; gap: 3rem; }
    
    .status-box { padding: 3rem; border-radius: 1.5rem; }
    .status-steps { display: flex; justify-content: space-between; position: relative; }
    .status-steps::before { 
        content: ''; position: absolute; top: 25px; left: 50px; right: 50px; 
        height: 2px; background: var(--gray-200); z-index: 0;
    }
    
    .step { display: flex; flex-direction: column; align-items: center; gap: 1rem; position: relative; z-index: 1; flex: 1; }
    .step .icon { 
        width: 50px; height: 50px; background: white; border: 2px solid var(--gray-200); 
        border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;
    }
    .step.completed .icon { border-color: var(--success); background: #f0fdf4; }
    .step.completed .label { color: var(--dark); font-weight: 600; }
    .step .label { font-size: 0.875rem; color: var(--secondary); text-align: center; }
    .step .date { font-size: 0.75rem; color: var(--secondary); opacity: 0.8; }

    .order-details { padding: 2rem; border-radius: 1rem; }
    .items { margin-bottom: 2rem; }
    .item { display: flex; gap: 1rem; margin-bottom: 1.5rem; }
    .item img { width: 60px; height: 60px; object-fit: contain; }
    .item .name { font-weight: 500; font-size: 0.875rem; }
    .item .price { font-size: 0.75rem; color: var(--secondary); }

    .summary .row { display: flex; justify-content: space-between; margin-bottom: 1rem; }
    .summary .total { border-top: 1px solid var(--gray-200); padding-top: 1rem; font-weight: 700; font-size: 1.125rem; }
    
    .badge { padding: 0.25rem 0.75rem; border-radius: 2rem; font-size: 0.75rem; background: var(--gray-200); }
    .badge.success { background: #f0fdf4; color: #166534; }

    @media (max-width: 992px) { .tracking-layout { grid-template-columns: 1fr; } .status-steps { flex-direction: column; gap: 2rem; align-items: flex-start; } .status-steps::before { display: none; } .step { flex-direction: row; } }
  `]
})
export class OrderTrackingComponent implements OnInit {
  order: Order | null = null;

  constructor(private route: ActivatedRoute, private orderService: OrderService) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
        const id = params.get('id');
        if (id) {
            this.orderService.getOrder(id).subscribe(res => this.order = res);
        }
    });
  }
}
