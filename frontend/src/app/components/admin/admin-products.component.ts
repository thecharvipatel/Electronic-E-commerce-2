import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product, Category } from '../../models/models';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-page glass">
        <div class="header">
            <h2>Manage Products</h2>
            <button class="btn btn-primary" (click)="toggleForm()">
                {{ showForm ? 'Close Form' : '+ Add Product' }}
            </button>
        </div>

        <div class="form-box" *ngIf="showForm">
            <h3>{{ isEdit ? 'Edit' : 'Add' }} Product</h3>
            <div class="form-grid">
                <div class="form-group">
                    <label>Product Name</label>
                    <input type="text" [(ngModel)]="product.name">
                </div>
                <div class="form-group">
                    <label>Price (₹)</label>
                    <input type="number" [(ngModel)]="product.price">
                </div>
                <div class="form-group">
                    <label>Category</label>
                    <select [(ngModel)]="product.category">
                        <option *ngFor="let cat of categories" [value]="cat._id">{{ cat.name }}</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Stock</label>
                    <input type="number" [(ngModel)]="product.stock">
                </div>
                <div class="form-group full">
                    <label>Product Image</label>
                    <div class="upload-container glass mb-3" [class.uploading]="uploading">
                        <div class="upload-controls">
                            <input type="file" #fileInput (change)="onFileSelected($event)" accept="image/*" style="display: none">
                            <button class="btn btn-outline" (click)="fileInput.click()" [disabled]="uploading">
                                {{ uploading ? 'Uploading...' : '📁 Choose Image From Folder' }}
                            </button>
                            <span class="file-name" *ngIf="selectedFileName">{{ selectedFileName }}</span>
                        </div>
                        <div class="or-text">OR enter URL/Path manually:</div>
                        <div class="image-input-group">
                            <input type="text" [(ngModel)]="product.image" placeholder="assets/products/name.webp or https://...">
                            <div class="preview-mini glass" *ngIf="product.image">
                                <img [src]="formatImageUrl(product.image)" alt="Preview">
                            </div>
                        </div>
                    </div>
                </div>
                <div class="form-group full">
                    <label>Description</label>
                    <textarea [(ngModel)]="product.description" rows="3"></textarea>
                </div>
            </div>
            <button class="btn btn-primary" (click)="saveProduct()" [disabled]="uploading">Save Product</button>
        </div>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr *ngFor="let p of products">
                        <td><img [src]="formatImageUrl(p.image)" width="50" height="50" style="object-fit: cover; border-radius: 4px;"></td>
                        <td>{{ p.name }}</td>
                        <td>₹{{ p.price }}</td>
                        <td>{{ p.stock }}</td>
                        <td>
                            <button class="action-btn" (click)="editProduct(p)">✏️</button>
                            <button class="action-btn delete" (click)="deleteProduct(p._id)">🗑️</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  `,
  styles: [`
    .admin-page { padding: 2.5rem; border-radius: 1.5rem; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; }
    
    .form-box { background: var(--light); padding: 2rem; border-radius: 1rem; margin-bottom: 3rem; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; }
    .full { grid-column: span 2; }
    
    input, select, textarea { width: 100%; padding: 0.75rem; border: 1px solid var(--gray-200); border-radius: 0.5rem; }
    
    .table-container { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 1rem; border-bottom: 2px solid var(--gray-200); }
    td { padding: 1rem; border-bottom: 1px solid var(--gray-200); }
    
    .action-btn { font-size: 1.125rem; padding: 0.5rem; }
    .action-btn.delete:hover { background: #fee2e2; }

    .upload-container { padding: 1.5rem; border: 2px dashed var(--gray-200); border-radius: 1rem; transition: all 0.3s; }
    .upload-container.uploading { border-color: var(--primary); background: rgba(37, 99, 235, 0.05); }
    .upload-controls { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
    .file-name { font-size: 0.875rem; color: var(--secondary); font-style: italic; }
    .or-text { font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; margin-bottom: 0.5rem; text-align: center; border-top: 1px solid var(--gray-200); padding-top: 0.5rem; }

    .image-input-group { display: flex; gap: 1rem; align-items: center; }
    .image-input-group input { flex: 1; }
    .preview-mini { width: 60px; height: 60px; border-radius: 0.5rem; overflow: hidden; border: 1px solid var(--gray-200); background: white; }
    .preview-mini img { width: 100%; height: 100%; object-fit: cover; }
    .mb-3 { margin-bottom: 1rem; }
  `]
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  product: any = { name: '', price: 0, category: '', stock: 0, image: '', description: '' };
  showForm = false;
  isEdit = false;
  editId = '';
  uploading = false;
  selectedFileName = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.reload().subscribe();
    this.productService.getCategories().subscribe(res => this.categories = res);
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) this.resetForm();
  }

  resetForm() {
    this.product = { name: '', price: 0, category: '', stock: 0, image: '', description: '' };
    this.isEdit = false;
    this.editId = '';
    this.selectedFileName = '';
  }

  editProduct(p: Product) {
    this.product = { ...p, category: (p.category as any)._id || p.category };
    this.isEdit = true;
    this.editId = p._id;
    this.showForm = true;
    this.selectedFileName = '';
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFileName = file.name;
      this.uploadFile(file);
    }
  }

  uploadFile(file: File) {
    const formData = new FormData();
    formData.append('image', file);
    this.uploading = true;

    this.productService.uploadImage(formData).subscribe({
      next: (res) => {
        this.product.image = res.image;
        this.uploading = false;
      },
      error: (err) => {
        alert('Upload failed: ' + (err.message || 'Error occurred'));
        this.uploading = false;
      }
    });
  }

  saveProduct() {
      // Auto-normalize path before saving if it's a local folder path
      this.product.image = this.product.image; // Keep as is if it's an /uploads path
      
      if (this.isEdit) {
          this.productService.updateProduct(this.editId, this.product).subscribe(() => this.onSaveSuccess());
      } else {
          this.productService.createProduct(this.product).subscribe(() => this.onSaveSuccess());
      }
  }

  onSaveSuccess() {
      this.reload().subscribe();
      this.toggleForm();
  }

  deleteProduct(id: string) {
      if (confirm('Delete product?')) {
          this.productService.deleteProduct(id).subscribe(() => this.reload().subscribe());
      }
  }

  reload() {
      return this.productService.getProducts().pipe(
          tap(res => this.products = res)
      );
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
