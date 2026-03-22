import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard container fade-in">
        <h2 class="mb-4">Dashboard Overview</h2>
        
        <div class="stats-grid">
            <div class="stat-card glass">
                <div class="stat-icon">💰</div>
                <div class="stat-info">
                    <p>Total Revenue</p>
                    <h3>₹{{ totalRevenue }}</h3>
                </div>
            </div>
            <div class="stat-card glass">
                <div class="stat-icon">📦</div>
                <div class="stat-info">
                    <p>Total Orders</p>
                    <h3>{{ totalOrders }}</h3>
                </div>
            </div>
            <div class="stat-card glass">
                <div class="stat-icon">💻</div>
                <div class="stat-info">
                    <p>Products</p>
                    <h3>{{ totalProducts }}</h3>
                </div>
            </div>
            <div class="stat-card glass">
                <div class="stat-icon">📁</div>
                <div class="stat-info">
                    <p>Categories</p>
                    <h3>{{ totalCategories }}</h3>
                </div>
            </div>
        </div>

        <div class="recent-activity glass mt-4">
            <h3>Recent Orders</h3>
            <p *ngIf="recentOrders.length === 0">No orders yet.</p>
            <table *ngIf="recentOrders.length > 0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User</th>
                        <th>Total</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr *ngFor="let order of recentOrders">
                        <td>{{ order._id.substring(0, 8) }}...</td>
                        <td>{{ order.user?.name || 'Guest' }}</td>
                        <td>₹{{ order.totalPrice }}</td>
                        <td><span class="badge" [class.success]="order.isPaid">{{ order.status }}</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  `,
  styles: [`
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; }
    .stat-card { padding: 2rem; display: flex; align-items: center; gap: 1.5rem; border-radius: 1rem; }
    .stat-icon { font-size: 2.5rem; }
    .stat-info p { color: var(--secondary); font-size: 0.875rem; margin-bottom: 0.25rem; }
    .stat-info h3 { font-size: 1.5rem; margin: 0; }
    
    .recent-activity { padding: 2.5rem; border-radius: 1.5rem; margin-top: 3rem; }
    .recent-activity h3 { margin-bottom: 2rem; }
    
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 1rem; color: var(--secondary); font-size: 0.875rem; border-bottom: 1px solid var(--gray-200); }
    td { padding: 1rem; border-bottom: 1px solid var(--gray-100); }
    
    .badge { padding: 0.25rem 0.75rem; border-radius: 1rem; font-size: 0.75rem; background: var(--gray-200); }
    .badge.success { background: #f0fdf4; color: #166534; }
    .mt-4 { margin-top: 2rem; }
    .mb-4 { margin-bottom: 2rem; }
  `]
})
export class AdminDashboardComponent implements OnInit {
  totalRevenue = 0;
  totalOrders = 0;
  totalProducts = 0;
  totalCategories = 0;
  recentOrders: any[] = [];

  constructor(private productService: ProductService, private orderService: OrderService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(res => this.totalProducts = res.length);
    this.productService.getCategories().subscribe(res => this.totalCategories = res.length);
    this.orderService.getAllOrders().subscribe(res => {
        this.totalOrders = res.length;
        this.recentOrders = res.slice(0, 5);
        this.totalRevenue = res.filter(o => o.isPaid).reduce((acc, o) => acc + o.totalPrice, 0);
    });
  }
}
