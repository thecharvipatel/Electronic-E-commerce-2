import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/models';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    private apiUrl = 'http://localhost:5000/api/orders';

    constructor(private http: HttpClient, private authService: AuthService) {}

    createOrder(order: Order): Observable<Order> {
        return this.http.post<Order>(this.apiUrl, order, { headers: this.authService.getAuthHeaders() });
    }

    getOrder(id: string): Observable<Order> {
        return this.http.get<Order>(`${this.apiUrl}/${id}`, { headers: this.authService.getAuthHeaders() });
    }

    getMyOrders(): Observable<Order[]> {
        return this.http.get<Order[]>(`${this.apiUrl}/myorders`, { headers: this.authService.getAuthHeaders() });
    }

    getAllOrders(): Observable<Order[]> {
        return this.http.get<Order[]>(this.apiUrl, { headers: this.authService.getAuthHeaders() });
    }

    payOrder(id: string, paymentResult: any): Observable<Order> {
        return this.http.put<Order>(`${this.apiUrl}/${id}/pay`, paymentResult, { headers: this.authService.getAuthHeaders() });
    }

    deliverOrder(id: string): Observable<Order> {
        return this.http.put<Order>(`${this.apiUrl}/${id}/deliver`, {}, { headers: this.authService.getAuthHeaders() });
    }
}
