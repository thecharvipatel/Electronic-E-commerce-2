import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="glass sticky-top">
      <div class="container nav-wrapper">
        <a routerLink="/" class="logo">ELECTRO<span>.</span></a>
        
        <nav [class.active]="isMenuOpen">
          <ul>
            <li><a routerLink="/" (click)="closeMenu()">Home</a></li>
            <li><a routerLink="/shop" (click)="closeMenu()">Shop</a></li>
            <li *ngIf="user?.isAdmin"><a routerLink="/admin" (click)="closeMenu()">Admin</a></li>
          </ul>
        </nav>

        <div class="actions">
          <a routerLink="/cart" class="cart-btn">
            <span class="icon">🛒</span>
            <span class="badge" *ngIf="cartCount > 0">{{ cartCount }}</span>
          </a>
          
          <ng-container *ngIf="user; else loginBtn">
            <div class="user-menu">
              <span class="user-name" (click)="toggleUserMenu()">{{ user.name }}</span>
              <div class="dropdown" [class.show]="isUserMenuOpen">
                <a routerLink="/profile" (click)="closeUserMenu()">Profile</a>
                <a routerLink="/order-tracking" (click)="closeUserMenu()">Tracking</a>
                <button (click)="logout()">Logout</button>
              </div>
            </div>
          </ng-container>
          
          <ng-template #loginBtn>
            <a routerLink="/login" class="btn btn-primary login-btn">Login</a>
          </ng-template>

          <button class="menu-toggle" (click)="toggleMenu()">
            <span class="bar"></span>
            <span class="bar"></span>
            <span class="bar"></span>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    header {
      padding: 1rem 0;
      position: sticky;
      top: 0;
      z-index: 1000;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(10px);
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }
    .nav-wrapper {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--dark);
    }
    .logo span { color: var(--primary); }
    
    nav ul {
      display: flex;
      gap: 2rem;
    }
    nav ul li a {
      font-weight: 500;
      color: var(--secondary);
    }
    nav ul li a:hover { color: var(--primary); }

    .actions {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    .cart-btn {
      position: relative;
      font-size: 1.25rem;
    }
    .badge {
      position: absolute;
      top: -10px;
      right: -10px;
      background: var(--primary);
      color: white;
      font-size: 0.75rem;
      padding: 2px 6px;
      border-radius: 50%;
    }

    .user-menu { position: relative; }
    .user-name { cursor: pointer; font-weight: 600; }
    .dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      background: white;
      box-shadow: var(--shadow-lg);
      border-radius: 0.5rem;
      padding: 0.5rem;
      display: none;
      flex-direction: column;
      min-width: 150px;
      margin-top: 1rem;
    }
    .dropdown.show { display: flex; }
    .dropdown a, .dropdown button {
      padding: 0.75rem 1rem;
      text-align: left;
      border-radius: 0.25rem;
    }
    .dropdown a:hover, .dropdown button:hover { background: var(--gray-100); }

    .menu-toggle { display: none; flex-direction: column; gap: 5px; }
    .bar { width: 25px; height: 3px; background: var(--dark); border-radius: 2px; }

    @media (max-width: 768px) {
      nav {
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: white;
        padding: 2rem;
        display: none;
        box-shadow: 0 10px 10px rgba(0,0,0,0.05);
      }
      nav.active { display: block; }
      nav ul { flex-direction: column; gap: 1rem; }
      .menu-toggle { display: flex; }
      .login-btn { display: none; }
    }
  `]
})
export class HeaderComponent {
  isMenuOpen = false;
  isUserMenuOpen = false;
  user: any = null;
  cartCount = 0;

  constructor(private authService: AuthService, private cartService: CartService) {
    this.authService.user.subscribe(user => this.user = user);
    this.cartService.cart$.subscribe(items => {
        this.cartCount = items.reduce((acc, item) => acc + item.qty, 0);
    });
  }

  toggleMenu() { this.isMenuOpen = !this.isMenuOpen; }
  closeMenu() { this.isMenuOpen = false; }
  toggleUserMenu() { this.isUserMenuOpen = !this.isUserMenuOpen; }
  closeUserMenu() { this.isUserMenuOpen = false; }
  logout() { this.authService.logout(); this.closeUserMenu(); }
}
