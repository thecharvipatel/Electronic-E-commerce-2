import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Product, Category } from '../models/models';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    // Adding timestamp to prevent potential aggressive browser caching
    private get productUrl() { return 'http://localhost:5000/api/products?_t=' + new Date().getTime(); }
    private get categoryUrl() { return 'http://localhost:5000/api/categories?_t=' + new Date().getTime(); }
    private uploadUrl = 'http://localhost:5000/api/upload';

    constructor(private http: HttpClient, private authService: AuthService) {}

    private handleError(error: HttpErrorResponse) {
        let msg = 'Server unreachable. Check if backend is running on port 5000.';
        if (error.error instanceof ErrorEvent) {
            msg = `Client Error: ${error.error.message}`;
        } else if (error.status !== 0) {
            msg = error.error?.message || `Server Error ${error.status}: ${error.statusText}`;
        }
        
        console.error('🚀 HTTP Error Details:', {
            url: error.url,
            status: error.status,
            message: msg,
            originalError: error
        });
        
        return throwError(() => new Error(msg));
    }

    // Product APIs
    getProducts(): Observable<Product[]> {
        console.log('📡 Fetching products from:', this.productUrl);
        return this.http.get<Product[]>(this.productUrl).pipe(
            tap(res => console.log(`📦 Loaded ${res.length} products successfully`)),
            catchError(this.handleError.bind(this))
        );
    }

    getProduct(id: string): Observable<Product> {
        return this.http.get<Product>(`http://localhost:5000/api/products/${id}`).pipe(
            catchError(this.handleError.bind(this))
        );
    }

    createProduct(product: any): Observable<Product> {
        return this.http.post<Product>('http://localhost:5000/api/products', product, { headers: this.authService.getAuthHeaders() }).pipe(
            catchError(this.handleError.bind(this))
        );
    }

    updateProduct(id: string, product: any): Observable<Product> {
        return this.http.put<Product>(`http://localhost:5000/api/products/${id}`, product, { headers: this.authService.getAuthHeaders() }).pipe(
            catchError(this.handleError.bind(this))
        );
    }

    deleteProduct(id: string): Observable<any> {
        return this.http.delete(`http://localhost:5000/api/products/${id}`, { headers: this.authService.getAuthHeaders() }).pipe(
            catchError(this.handleError.bind(this))
        );
    }

    // Category APIs
    getCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(this.categoryUrl).pipe(
            tap(res => console.log(`📁 Loaded ${res.length} categories`)),
            catchError(this.handleError.bind(this))
        );
    }

    createCategory(category: any): Observable<Category> {
        return this.http.post<Category>('http://localhost:5000/api/categories', category, { headers: this.authService.getAuthHeaders() }).pipe(
            catchError(this.handleError.bind(this))
        );
    }

    deleteCategory(id: string): Observable<any> {
        return this.http.delete(`http://localhost:5000/api/categories/${id}`, { headers: this.authService.getAuthHeaders() }).pipe(
            catchError(this.handleError.bind(this))
        );
    }

    uploadImage(formData: FormData): Observable<any> {
        return this.http.post(this.uploadUrl, formData, { headers: this.authService.getAuthHeaders() }).pipe(
            catchError(this.handleError.bind(this))
        );
    }
}
