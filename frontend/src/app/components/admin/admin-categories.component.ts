import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Category } from '../../models/models';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-page glass">
        <div class="header">
            <h2>Manage Categories</h2>
            <button class="btn btn-primary" (click)="showForm = !showForm">
                {{ showForm ? 'Close Form' : '+ Add Category' }}
            </button>
        </div>

        <div class="form-box" *ngIf="showForm">
            <h3>{{ isEdit ? 'Edit' : 'Add' }} Category</h3>
            <div class="form-grid">
                <div class="form-group">
                    <label>Category Name</label>
                    <input type="text" [(ngModel)]="category.name" placeholder="e.g. Laptops">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <input type="text" [(ngModel)]="category.description" placeholder="Short description">
                </div>
            </div>
            <button class="btn btn-primary" (click)="saveCategory()">Save Category</button>
        </div>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr *ngFor="let cat of categories">
                        <td>{{ cat.name }}</td>
                        <td>{{ cat.description }}</td>
                        <td>
                            <button class="action-btn delete" (click)="deleteCategory(cat._id)">🗑️</button>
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
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 1.5rem; }
    
    .table-container { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 1.25rem; border-bottom: 2px solid var(--gray-200); color: var(--secondary); font-size: 0.875rem; text-transform: uppercase; }
    td { padding: 1.25rem; border-bottom: 1px solid var(--gray-200); }
    
    .action-btn { font-size: 1.25rem; padding: 0.5rem; border-radius: 0.5rem; }
    .action-btn.delete:hover { background: #fee2e2; }
  `]
})
export class AdminCategoriesComponent implements OnInit {
  categories: Category[] = [];
  category = { name: '', description: '' };
  showForm = false;
  isEdit = false;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.productService.getCategories().subscribe(res => this.categories = res);
  }

  saveCategory() {
    this.productService.createCategory(this.category).subscribe(() => {
        this.loadCategories();
        this.category = { name: '', description: '' };
        this.showForm = false;
    });
  }

  deleteCategory(id: string) {
    if (confirm('Are you sure?')) {
        this.productService.deleteCategory(id).subscribe(() => this.loadCategories());
    }
  }
}
