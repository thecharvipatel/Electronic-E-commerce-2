import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container fade-in">
        <div class="auth-box glass">
            <h2>Create Account</h2>
            <p>Join ELECTRO and enjoy premium shopping.</p>

            <form (ngSubmit)="register()">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" [(ngModel)]="name" name="name" required placeholder="John Doe">
                </div>
                <div class="form-group">
                    <label>Email Address</label>
                    <input type="email" [(ngModel)]="email" name="email" required placeholder="name@example.com">
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" [(ngModel)]="password" name="password" required placeholder="••••••••">
                </div>
                <div class="error" *ngIf="error">{{ error }}</div>
                <button type="submit" class="btn btn-primary w-100" [disabled]="loading">
                    {{ loading ? 'Creating Account...' : 'Register' }}
                </button>
            </form>

            <p class="footer">Already have an account? <a routerLink="/login">Login here</a></p>
        </div>
    </div>
  `,
  styles: [`
    .container { display: flex; align-items: center; justify-content: center; min-height: 70vh; }
    .auth-box { 
        width: 100%; max-width: 450px; padding: 3rem; border-radius: 1.5rem; text-align: center; 
    }
    h2 { margin-bottom: 0.5rem; }
    p { color: var(--secondary); margin-bottom: 2.5rem; }
    
    .form-group { text-align: left; margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 500; font-size: 0.875rem; }
    input { 
        width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--gray-200); 
        border-radius: 0.5rem; background: var(--light);
    }

    .error { color: var(--danger); margin-bottom: 1rem; font-size: 0.875rem; }
    .w-100 { width: 100%; }
    
    .footer { margin-top: 2rem; font-size: 0.875rem; }
    .footer a { color: var(--primary); font-weight: 600; }
  `]
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    this.loading = true;
    this.error = '';
    this.authService.register(this.name, this.email, this.password).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => {
            this.error = err.error?.message || 'Registration failed';
            this.loading = false;
        }
    });
  }
}
