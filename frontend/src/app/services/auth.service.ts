import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:5000/api/users';
    private userSubject: BehaviorSubject<User | null>;
    public user: Observable<User | null>;

    constructor(private http: HttpClient) {
        const storedUser = localStorage.getItem('electroUser');
        this.userSubject = new BehaviorSubject<User | null>(storedUser ? JSON.parse(storedUser) : null);
        this.user = this.userSubject.asObservable();
    }

    public get userValue(): User | null {
        return this.userSubject.value;
    }

    login(email: string, password: string): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/login`, { email, password })
            .pipe(map(user => {
                localStorage.setItem('electroUser', JSON.stringify(user));
                this.userSubject.next(user);
                return user;
            }));
    }

    register(name: string, email: string, password: string): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}`, { name, email, password })
            .pipe(map(user => {
                localStorage.setItem('electroUser', JSON.stringify(user));
                this.userSubject.next(user);
                return user;
            }));
    }

    logout() {
        localStorage.removeItem('electroUser');
        this.userSubject.next(null);
    }

    getAuthHeaders(): HttpHeaders {
        const token = this.userValue?.token;
        return new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });
    }
}
