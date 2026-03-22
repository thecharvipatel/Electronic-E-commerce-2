import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="fade-in">
      <div class="container grid">
        <div class="info">
          <a class="logo">ELECTRO<span>.</span></a>
          <p>Your one-stop shop for premium electronic parts and devices. Quality guaranteed.</p>
        </div>
        <div class="links">
          <h4>Quick Links</h4>
          <ul>
            <li><a routerLink="/">Home</a></li>
            <li><a routerLink="/shop">Shop</a></li>
            <li><a routerLink="/cart">Cart</a></li>
          </ul>
        </div>
        <div class="contact">
          <h4>Contact Us</h4>
          <p>Email: support@electro.com</p>
          <p>Phone: +91 12345 67890</p>
        </div>
      </div>
      <div class="bottom">
        <div class="container">
          <p>&copy; 2026 ELECTRO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    footer {
      background: var(--dark);
      color: var(--white);
      padding: 4rem 0 0;
      margin-top: 4rem;
    }
    .grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 4rem;
      padding-bottom: 4rem;
    }
    .logo { font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; display: block; }
    .logo span { color: var(--primary); }
    p { color: var(--gray-300); }
    h4 { margin-bottom: 1.5rem; font-size: 1.25rem; }
    ul li { margin-bottom: 0.75rem; }
    ul li a { color: var(--gray-300); }
    ul li a:hover { color: var(--primary); }
    
    .bottom {
      border-top: 1px solid var(--gray-800);
      padding: 1.5rem 0;
      text-align: center;
      font-size: 0.875rem;
      color: var(--gray-300);
    }

    @media (max-width: 768px) {
      .grid { grid-template-columns: 1fr; gap: 2rem; }
    }
  `]
})
export class FooterComponent {}
