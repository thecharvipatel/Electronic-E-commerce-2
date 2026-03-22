import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container fade-in" *ngIf="product">
        <div class="breadcrumb">
            <a routerLink="/shop">Shop</a> / <span>{{ product.name }}</span>
        </div>

        <div class="product-layout">
            <div class="product-image glass">
                <img [src]="formatImageUrl(product.image)" [alt]="product.name">
            </div>

            <div class="product-info">
                <h1>{{ product.name }}</h1>
                <p class="price">₹{{ product.price }}</p>
                
                <div class="stock-status" [class.out]="product.stock === 0">
                    {{ product.stock > 0 ? 'In Stock (' + product.stock + ')' : 'Out of Stock' }}
                </div>

                <div class="description">
                    <h3>Description</h3>
                    <p>{{ product.description }}</p>
                </div>

                <div class="add-to-cart-section" *ngIf="product.stock > 0">
                    <div class="quantity">
                        <button (click)="changeQty(-1)">-</button>
                        <span>{{ qty }}</span>
                        <button (click)="changeQty(1)">+</button>
                    </div>
                    <button class="btn btn-primary btn-lg" (click)="addToCart()">Add to Cart</button>
                </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .breadcrumb { margin-bottom: 2rem; color: var(--secondary); }
    .breadcrumb a:hover { color: var(--primary); }
    
    .product-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
    
    .product-image { 
        border-radius: 1.5rem; overflow: hidden; height: 500px; 
        display: flex; align-items: center; justify-content: center;
    }
    .product-image img { max-width: 100%; max-height: 100%; object-fit: contain; }

    .product-info h1 { font-size: 2.5rem; margin-bottom: 1rem; }
    .price { font-size: 2rem; font-weight: 700; color: var(--primary); margin-bottom: 1.5rem; }
    
    .stock-status { 
        display: inline-block; padding: 0.5rem 1rem; border-radius: 2rem; 
        background: #dcfce7; color: #166534; font-weight: 600; font-size: 0.875rem;
        margin-bottom: 2rem;
    }
    .stock-status.out { background: #fee2e2; color: #991b1b; }

    .description { margin-bottom: 3rem; }
    .description h3 { margin-bottom: 1rem; font-size: 1.25rem; }
    .description p { color: var(--secondary); font-size: 1.125rem; }

    .add-to-cart-section { display: flex; gap: 2rem; align-items: center; }
    
    .quantity { 
        display: flex; align-items: center; gap: 1.5rem; 
        background: var(--white); padding: 0.5rem 1rem; border-radius: 0.5rem;
        border: 1px solid var(--gray-200);
    }
    .quantity button { font-size: 1.5rem; font-weight: 600; width: 30px; }
    .quantity span { font-size: 1.25rem; font-weight: 600; min-width: 20px; text-align: center; }

    @media (max-width: 768px) {
        .product-layout { grid-template-columns: 1fr; gap: 2rem; }
        .product-image { height: 350px; }
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  qty: number = 1;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
        this.productService.getProduct(id).subscribe(res => this.product = res);
    }
  }

  changeQty(n: number) {
    if (this.qty + n >= 1 && this.qty + n <= (this.product?.stock || 0)) {
        this.qty += n;
    }
  }

  addToCart() {
    if (this.product) {
        this.cartService.addToCart({
            product: this.product._id,
            name: this.product.name,
            image: this.product.image,
            price: this.product.price,
            qty: this.qty
        });
        this.router.navigate(['/cart']);
    }
  }

  formatImageUrl(url: string): string {
      if (!url) return '';
      if (url.startsWith('http')) return url;
      if (url.startsWith('/uploads')) return 'http://localhost:5000' + url;
      if (url.includes('assets\\products\\') || url.includes('assets/products/')) {
          const parts = url.replace(/\\/g, '/').split('assets/products/');
          return 'assets/products/' + parts[parts.length - 1];
      }
      return url;
  }
}
