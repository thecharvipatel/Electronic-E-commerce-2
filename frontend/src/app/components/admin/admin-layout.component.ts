import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="admin-container fade-in">
        <aside class="sidebar glass">
            <div class="sidebar-header">
                <h2>Admin Panel</h2>
            </div>
            <nav>
                <ul>
                    <li><a routerLink="/admin/dashboard" routerLinkActive="active">📊 Dashboard</a></li>
                    <li><a routerLink="/admin/categories" routerLinkActive="active">📁 Categories</a></li>
                    <li><a routerLink="/admin/products" routerLinkActive="active">💻 Products</a></li>
                    <li><a routerLink="/admin/orders" routerLinkActive="active">🛒 Orders</a></li>
                    <li class="back-site"><a routerLink="/">⬅ Back to Site</a></li>
                </ul>
            </nav>
        </aside>

        <main class="admin-main">
            <router-outlet></router-outlet>
        </main>
    </div>
  `,
  styles: [`
    .admin-container { display: grid; grid-template-columns: 280px 1fr; min-height: 80vh; gap: 2rem; padding: 2rem 0; }
    
    .sidebar { padding: 2rem; border-radius: 1.5rem; height: fit-content; position: sticky; top: 100px; }
    .sidebar-header { margin-bottom: 3rem; text-align: center; }
    .sidebar-header h2 { font-size: 1.5rem; color: var(--primary); }
    
    nav ul { display: flex; flex-direction: column; gap: 0.5rem; }
    nav ul li a { 
        display: block; padding: 1rem 1.5rem; border-radius: 0.75rem; 
        font-weight: 500; color: var(--secondary); transition: var(--transition);
    }
    nav ul li a:hover, nav ul li a.active { 
        background: var(--primary); color: var(--white); transform: translateX(5px);
    }
    
    .back-site { margin-top: 3rem; border-top: 1px solid var(--gray-200); padding-top: 1rem; }

    @media (max-width: 992px) {
        .admin-container { grid-template-columns: 1fr; }
        .sidebar { position: static; }
        nav ul { flex-direction: row; flex-wrap: wrap; }
    }
  `]
})
export class AdminLayoutComponent {}
