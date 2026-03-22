import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product, Category } from '../../models/models';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container shop-page fade-in">
        <aside class="filters">
            <div class="filter-box glass">
                <h3>Categories</h3>
                <ul *ngIf="categories.length > 0">
                    <li [class.active]="!selectedCategory">
                        <a (click)="filterByCategory('')">All Categories</a>
                    </li>
                    <li *ngFor="let cat of categories" [class.active]="selectedCategory === cat._id">
                        <a (click)="filterByCategory(cat._id)">{{ cat.name }}</a>
                    </li>
                </ul>
                <p *ngIf="categories.length === 0" class="text-muted">No categories found.</p>
            </div>
        </aside>

        <main class="products-area">
            <div class="shop-header">
                <h2>Our Products</h2>
                <div class="sort" *ngIf="!loading">
                    <span>{{ products.length }} items</span>
                </div>
            </div>

            <!-- Error Message -->
            <div class="alert alert-danger glass mb-4" *ngIf="errorMessage" style="background: #fee2e2; color: #991b1b; padding: 1rem; border-radius: 0.5rem;">
                <strong>Error:</strong> {{ errorMessage }}
                <button (click)="ngOnInit()" class="btn btn-sm" style="margin-left: 1rem;">Retry</button>
            </div>

            <!-- Loading Spinner -->
            <div class="text-center py-5" *ngIf="loading">
                <div class="spinner">Loading products...</div>
            </div>

            <div class="product-grid" *ngIf="!loading && products.length > 0">
                <div class="product-card" *ngFor="let product of products">
                    <div class="img-container">
                        <img [src]="formatImageUrl(product.image)" 
                             [alt]="product.name"
                             (error)="onImgError($event)">
                    </div>
                    <div class="details">
                        <p class="cat-name">{{ getCategoryName(product.category) }}</p>
                        <h3>{{ product.name }}</h3>
                        <p class="price">₹{{ product.price }}</p>
                        <a [routerLink]="['/product', product._id]" class="btn btn-outline">View Details</a>
                    </div>
                </div>
            </div>

            <div class="empty-state glass" *ngIf="!loading && products.length === 0 && !errorMessage">
                <p>No products found in this category.</p>
                <button (click)="filterByCategory('')" class="btn btn-primary mt-3">Reset Filters</button>
            </div>
        </main>
    </div>
  `,
  styles: [`
    .shop-page { display: grid; grid-template-columns: 250px 1fr; gap: 3rem; }
    
    .filters { position: sticky; top: 100px; height: fit-content; }
    .filter-box { background: white; padding: 1.5rem; border-radius: 1rem; box-shadow: var(--shadow); }
    .filter-box h3 { margin-bottom: 1.5rem; font-size: 1.125rem; }
    .filter-box ul li { margin-bottom: 0.75rem; }
    .filter-box ul li a { color: var(--secondary); display: block; padding: 0.5rem; border-radius: 0.5rem; cursor: pointer; }
    .filter-box ul li.active a, .filter-box ul li a:hover { 
        background: var(--light); color: var(--primary); font-weight: 600; 
    }

    .shop-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    
    .product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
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
    .img-container { height: 220px; background: #f1f5f9; display: flex; align-items: center; justify-content: center; }
    .img-container img { width: 100%; height: 100%; object-fit: cover; }
    .details { padding: 1.5rem; }
    .cat-name { font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.5rem; }
    .details h3 { font-size: 1.125rem; margin-bottom: 0.5rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .price { font-weight: 700; color: var(--primary); font-size: 1.25rem; margin-bottom: 1.25rem; }
    .btn-outline { width: 100%; }

    .empty-state { text-align: center; padding: 4rem; background: white; border-radius: 1rem; }
    .spinner { font-size: 1.25rem; color: var(--secondary); }

    @media (max-width: 768px) {
        .shop-page { grid-template-columns: 1fr; }
        .filters { position: static; }
    }
  `]
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  allProducts: Product[] = [];
  categories: Category[] = [];
  selectedCategory: string = '';
  loading = true;
  errorMessage = '';

  constructor(private productService: ProductService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getCategories().subscribe({
        next: (res) => this.categories = res,
        error: (err) => console.error('Error fetching categories:', err)
    });

    this.productService.getProducts().subscribe({
        next: (res) => {
            console.log('📦 Products received in ShopComponent:', res);
            this.allProducts = res;
            this.route.queryParams.subscribe(params => {
                this.selectedCategory = params['category'] || '';
                this.applyFilter();
            });
            this.loading = false;
        },
        error: (err) => {
            console.error('❌ Error fetching products:', err);
            this.errorMessage = err.message || 'Could not load products. Please check server status.';
            this.loading = false;
        }
    });
  }

  filterByCategory(catId: string) {
    this.selectedCategory = catId;
    this.applyFilter();
  }

  applyFilter() {
    if (this.selectedCategory) {
        this.products = this.allProducts.filter(p => {
             if (!p.category) return false;
             const cat = p.category as any;
             return (typeof cat === 'string' ? cat : cat._id) === this.selectedCategory;
        });
    } else {
        this.products = this.allProducts;
    }
  }

  getCategoryName(cat: any): string {
    if (!cat) return 'Uncategorized';
    return typeof cat === 'string' ? 'Electronic' : cat.name;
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
      event.target.src = 'https://via.placeholder.com/500x500?text=Product+Image';
  }
}
