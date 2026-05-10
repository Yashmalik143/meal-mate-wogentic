import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-food',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>🍕 Order Food with AI</h2>
      <p>Search for restaurants and place orders instantly</p>

      <form (ngSubmit)="onSearch()">
        <div>
          <label>Search by Cuisine:</label>
          <input [(ngModel)]="cuisine" name="cuisine" placeholder="Pizza, Biryani, Sushi..." required />
        </div>
        <button type="submit" [disabled]="loading">{{ loading ? 'Searching...' : 'Search Restaurants' }}</button>
      </form>

      <div *ngIf="restaurants.length > 0" class="results">
        <h3>🏪 Restaurants Found</h3>
        <div class="restaurant-grid">
          <div *ngFor="let rest of restaurants" class="restaurant-card">
            <h4>{{ rest.name }}</h4>
            <p>⭐ {{ rest.rating }} | {{ rest.cuisine }}</p>
            <p>⏱️ {{ rest.deliveryTime }} mins</p>
            <button (click)="viewMenu(rest.id)">View Menu</button>
          </div>
        </div>
      </div>

      <div *ngIf="selectedMenu" class="menu">
        <h3>📋 Menu</h3>
        <ul>
          <li *ngFor="let item of selectedMenu">{{ item }}</li>
        </ul>
        <div>
          <input [(ngModel)]="itemsToOrder" name="items" placeholder="Select items (comma-separated)..." />
          <button (click)="placeOrder()">Order Now</button>
        </div>
      </div>

      <div *ngIf="order" class="order-confirmation">
        <h3>✅ Order Confirmed!</h3>
        <p><strong>Order ID:</strong> {{ order.id }}</p>
        <p><strong>Restaurant:</strong> {{ order.restaurantName }}</p>
        <p><strong>Items:</strong> {{ order.items }}</p>
        <p><strong>Total:</strong> ₹{{ order.total }}</p>
        <p><strong>ETA:</strong> {{ order.deliveryTime }} mins</p>
      </div>

      <div *ngIf="error" class="error">{{ error }}</div>
    </div>
  `,
  styles: [`
    .container { max-width: 700px; margin: 20px auto; padding: 20px; background: #f9f9f9; border-radius: 8px; }
    h2 { color: #333; }
    form { display: flex; gap: 10px; margin-bottom: 20px; }
    input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 4px; }
    button { padding: 10px 20px; background: #ff6b35; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
    button:hover { background: #e55a2b; }
    .restaurant-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px; margin-bottom: 20px; }
    .restaurant-card { background: white; padding: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .restaurant-card h4 { margin: 0 0 10px 0; color: #333; }
    .restaurant-card p { margin: 5px 0; color: #666; font-size: 14px; }
    .menu { background: white; padding: 20px; border-radius: 8px; margin-top: 20px; }
    .menu ul { list-style: none; padding: 0; }
    .menu li { padding: 8px 0; border-bottom: 1px solid #eee; }
    .order-confirmation { background: #e8f5e9; padding: 20px; border-radius: 8px; margin-top: 20px; }
    .error { color: #d32f2f; padding: 15px; background: #ffebee; border-radius: 4px; margin-top: 20px; }
  `]
})
export class FoodComponent {
  cuisine = '';
  restaurants: any[] = [];
  selectedMenu: string[] = [];
  itemsToOrder = '';
  order: any = null;
  loading = false;
  error = '';

  constructor(private http: HttpClient) {}

  onSearch() {
    this.loading = true;
    this.error = '';

    this.http.get(`http://localhost:5247/api/food/search?cuisine=${this.cuisine}`)
      .subscribe({
        next: (response: any) => {
          this.restaurants = response;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error searching restaurants. Please try again.';
          this.loading = false;
        }
      });
  }

  viewMenu(restaurantId: string) {
    this.http.get(`http://localhost:5247/api/food/menu/${restaurantId}`)
      .subscribe({
        next: (response: any) => {
          this.selectedMenu = response;
        },
        error: (err) => {
          this.error = 'Error fetching menu. Please try again.';
        }
      });
  }

  placeOrder() {
    if (!this.itemsToOrder) {
      this.error = 'Please select items to order';
      return;
    }

    const restaurantId = this.restaurants[0]?.id || '1';
    const payload = {
      restaurantId: restaurantId,
      items: this.itemsToOrder
    };

    this.http.post('http://localhost:5247/api/food/order', payload)
      .subscribe({
        next: (response: any) => {
          this.order = { ...response, deliveryTime: '30' };
        },
        error: (err) => {
          this.error = 'Error placing order. Please try again.';
        }
      });
  }
}
