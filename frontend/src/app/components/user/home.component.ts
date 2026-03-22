import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="hero fade-in">
      <div class="container hero-content">
        <h1>Future of Computing <span>Is Here.</span></h1>
        <p>Explore the latest in tech, from high-performance laptops to next-gen components.</p>
        <a routerLink="/shop" class="btn btn-primary btn-lg">Shop Now</a>
      </div>
    </section>

    <!-- Error Message -->
    <div class="container mt-4" *ngIf="errorMessage">
        <div class="alert alert-danger glass" style="background: #fee2e2; color: #991b1b; padding: 1rem; border-radius: 0.5rem;">
            <strong>Error:</strong> {{ errorMessage }}
            <button class="btn btn-sm" (click)="ngOnInit()" style="margin-left: 1rem;">Retry</button>
        </div>
    </div>

    <!-- Loading Spinner -->
    <div class="container text-center py-5" *ngIf="loading">
        <div class="spinner">Loading featured products...</div>
    </div>

    <section class="categories container fade-in" style="animation-delay: 0.2s" *ngIf="categories.length > 0">
      <h2 class="section-title">Shop by Category</h2>
      <div class="category-grid">
        <div class="category-card glass" *ngFor="let cat of categories">
          <h3>{{ cat.name }}</h3>
          <p>{{ cat.description }}</p>
          <a [routerLink]="['/shop']" [queryParams]="{ category: cat._id }">Explore &rarr;</a>
        </div>
      </div>
    </section>

    <section class="featured-products container fade-in" style="animation-delay: 0.4s" *ngIf="latestProducts.length > 0">
        <h2 class="section-title">Latest Arrivals</h2>
        <div class="product-grid">
            <div class="product-card" *ngFor="let product of latestProducts">
                <div class="img-container">
                    <img [src]="formatImageUrl(product.image)" 
                         [alt]="product.name"
                         (error)="onImgError($event)">
                </div>
                <div class="details">
                    <h3>{{ product.name }}</h3>
                    <p class="price">₹{{ product.price }}</p>
                    <a [routerLink]="['/product', product._id]" class="btn btn-outline">View Details</a>
                </div>
            </div>
        </div>
    </section>

    <div class="container text-center py-5" *ngIf="!loading && latestProducts.length === 0 && !errorMessage">
        <p>No products found. Please check back later.</p>
    </div>
  `,
  styles: [`
    .hero {
      height: 60vh;
      display: flex;
      align-items: center;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: white;
      border-radius: 1.5rem;
      margin: 0 1.5rem 4rem;
      overflow: hidden;
      position: relative;
    }
    .hero::after {
        content: '';
        position: absolute;
        top: 0; right: 0; bottom: 0; left: 0;
        background: radial-gradient(circle at top right, rgba(37, 99, 235, 0.2), transparent);
    }
    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 600px;
    }
    .hero h1 { font-size: 3.5rem; margin-bottom: 1.5rem; line-height: 1.2; }
    .hero h1 span { color: var(--primary); }
    .hero p { font-size: 1.25rem; color: var(--gray-300); margin-bottom: 2rem; }
    .btn-lg { padding: 1rem 2.5rem; font-size: 1.125rem; }

    .section-title { margin-bottom: 2.5rem; font-size: 2rem; text-align: center; }
    
    .category-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2rem;
      margin-bottom: 5rem;
    }
    .category-card {
      padding: 2.5rem;
      border-radius: 1rem;
      transition: var(--transition);
    }
    .category-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); }
    .category-card h3 { margin-bottom: 1rem; }
    .category-card a { color: var(--primary); font-weight: 600; }

    .product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
    }
    .product-card {
        background: white;
        border-radius: 1rem;
        overflow: hidden;
        box-shadow: var(--shadow);
        transition: var(--transition);
    }
    .product-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); }
    .img-container { height: 200px; overflow: hidden; background: #f1f5f9; display: flex; align-items: center; justify-content: center; }
    .img-container img { width: 100%; height: 100%; object-fit: cover; }
    .details { padding: 1.5rem; }
    .details h3 { font-size: 1.125rem; margin-bottom: 0.5rem; }
    .price { font-weight: 700; color: var(--primary); font-size: 1.25rem; margin-bottom: 1.25rem; }
    .btn-outline { width: 100%; }

    .spinner { font-size: 1.25rem; color: var(--secondary); font-weight: 500; }

    @media (max-width: 768px) {
      .hero h1 { font-size: 2.5rem; }
      .hero { height: auto; padding: 4rem 0; text-align: center; }
    }
  `]
})
export class HomeComponent implements OnInit {
  categories: any[] = [];
  latestProducts: Product[] = [];
  loading = true;
  errorMessage = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loading = true;
    this.errorMessage = '';
    
    this.productService.getCategories().subscribe({
        next: (res) => this.categories = res,
        error: (err) => console.error('Error fetching categories:', err)
    });

    this.productService.getProducts().subscribe({
        next: (res) => {
            console.log('📦 Products received in HomeComponent:', res);
            this.latestProducts = res.slice(0, 4);
            this.loading = false;
        },
        error: (err) => {
            console.error('❌ Error fetching products:', err);
            this.errorMessage = err.message || 'Could not load products. Please ensure the server is running.';
            this.loading = false;
        }
    });
  }

  formatImageUrl(url: string): string {
      if (!url) return 'assets/placeholder-product.webp';
      if (url.startsWith('http')) return url;
      if (url.startsWith('/uploads')) return 'http://localhost:5000' + url;
      if (url.includes('assets\\products\\') || url.includes('assets/products/')) {
          const parts = url.replace(/\\/g, '/').split('assets/products/');
          return 'assets/products/' + parts[parts.length - 1];
      }
      return url;
  }

  onImgError(event: any) {
      console.warn('⚠️ Image load error, using fallback');
      event.target.src = 'https://via.placeholder.com/500x500?text=Product+Image';
  }
}
