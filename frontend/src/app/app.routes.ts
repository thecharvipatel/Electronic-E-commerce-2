import { Routes } from '@angular/router';
import { HomeComponent } from './components/user/home.component';
import { ShopComponent } from './components/user/shop.component';
import { ProductDetailComponent } from './components/user/product-detail.component';
import { CartComponent } from './components/user/cart.component';
import { LoginComponent } from './components/user/login.component';
import { RegisterComponent } from './components/user/register.component';
import { CheckoutComponent } from './components/user/checkout.component';
import { OrderTrackingComponent } from './components/user/order-tracking.component';
import { AdminLayoutComponent } from './components/admin/admin-layout.component';
import { AdminCategoriesComponent } from './components/admin/admin-categories.component';
import { AdminProductsComponent } from './components/admin/admin-products.component';
import { AdminOrdersComponent } from './components/admin/admin-orders.component';
import { AdminDashboardComponent } from './components/admin/admin-dashboard.component';
import { ProfileComponent } from './components/user/profile.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'shop', component: ShopComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'order-tracking', component: OrderTrackingComponent },
  { path: 'order-tracking/:id', component: OrderTrackingComponent },
  { path: 'profile', component: ProfileComponent },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
        { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
        { path: 'dashboard', component: AdminDashboardComponent },
        { path: 'categories', component: AdminCategoriesComponent },
        { path: 'products', component: AdminProductsComponent },
        { path: 'orders', component: AdminOrdersComponent },
    ]
  }
];
