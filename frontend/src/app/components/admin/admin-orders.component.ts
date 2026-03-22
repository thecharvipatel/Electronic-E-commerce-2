import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/models';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="admin-page glass">
        <div class="header">
            <h2>Order Management</h2>
        </div>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>User</th>
                        <th>Total</th>
                        <th>Paid</th>
                        <th>Delivered</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr *ngFor="let order of orders">
                        <td>{{ order.createdAt | date:'shortDate' }}</td>
                        <td>{{ order.user?.name || 'Guest' }}</td>
                        <td>₹{{ order.totalPrice }}</td>
                        <td>
                            <span class="badge" [class.success]="order.isPaid">{{ order.isPaid ? 'Yes' : 'No' }}</span>
                        </td>
                        <td>
                            <span class="badge" [class.success]="order.isDelivered">{{ order.isDelivered ? 'Yes' : 'No' }}</span>
                        </td>
                        <td>
                            <button class="btn btn-outline" *ngIf="!order.isDelivered" (click)="deliverOrder(order._id!)">Mark Delivered</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  `,
  styles: [`
    .admin-page { padding: 2.5rem; border-radius: 1.5rem; }
    .header { margin-bottom: 3rem; }
    
    .table-container { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 1.25rem; border-bottom: 2px solid var(--gray-200); }
    td { padding: 1.25rem; border-bottom: 1px solid var(--gray-200); }
    
    .badge { padding: 0.25rem 0.75rem; border-radius: 2rem; font-size: 0.75rem; background: var(--gray-200); }
    .badge.success { background: #f0fdf4; color: #166534; }
  `]
})
export class AdminOrdersComponent implements OnInit {
  orders: any[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.orderService.getAllOrders().subscribe(res => this.orders = res);
  }

  deliverOrder(id: string) {
      if (confirm('Mark as delivered?')) {
          this.orderService.deliverOrder(id).subscribe(() => {
              this.orderService.getAllOrders().subscribe(res => this.orders = res);
          });
      }
  }
}
