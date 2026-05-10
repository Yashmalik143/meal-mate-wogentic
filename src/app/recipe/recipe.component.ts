import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recipe',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>🍳 Recipe to Grocery Cart</h2>
      <p>Enter a recipe, get instant Instamart cart!</p>

      <form (ngSubmit)="onSubmit()">
        <div>
          <label>Recipe Name:</label>
          <input [(ngModel)]="recipeName" name="recipeName" placeholder="e.g., Chicken Biryani" required />
        </div>

        <div>
          <label>Ingredients (comma-separated):</label>
          <textarea [(ngModel)]="ingredients" name="ingredients" placeholder="Rice, Chicken, Onions, Garlic..." required></textarea>
        </div>

        <button type="submit" [disabled]="loading">{{ loading ? 'Processing...' : 'Build Cart' }}</button>
      </form>

      <div *ngIf="cart" class="result">
        <h3>📦 Your Grocery Cart</h3>
        <table>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
          <tr *ngFor="let item of cart.items" [class.not-found]="!item.found">
            <td>{{ item.name }}</td>
            <td>{{ item.quantity }}</td>
            <td>₹{{ item.estimatedPrice }}</td>
            <td>{{ item.found ? '✅ Found' : '❌ Not Available' }}</td>
          </tr>
        </table>
        <h4>Total: ₹{{ cart.total }}</h4>
      </div>

      <div *ngIf="error" class="error">{{ error }}</div>
    </div>
  `,
  styles: [`
    .container { max-width: 600px; margin: 20px auto; padding: 20px; background: #f9f9f9; border-radius: 8px; }
    h2 { color: #333; margin-bottom: 10px; }
    p { color: #666; margin-bottom: 20px; }
    form { display: flex; flex-direction: column; gap: 15px; }
    label { font-weight: bold; color: #333; }
    input, textarea { padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px; }
    button { padding: 12px 20px; background: #ff6b35; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
    button:hover { background: #e55a2b; }
    button:disabled { background: #ccc; cursor: not-allowed; }
    .result { margin-top: 30px; background: white; padding: 20px; border-radius: 8px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
    table th, table td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
    table th { background: #f0f0f0; font-weight: bold; }
    table tr.not-found { background: #ffe6e6; }
    .error { color: #d32f2f; padding: 15px; background: #ffebee; border-radius: 4px; margin-top: 20px; }
  `]
})
export class RecipeComponent {
  recipeName = '';
  ingredients = '';
  cart: any = null;
  loading = false;
  error = '';

  constructor(private http: HttpClient) {}

  onSubmit() {
    this.loading = true;
    this.error = '';

    const payload = {
      name: this.recipeName,
      ingredients: this.ingredients
    };

    this.http.post('http://localhost:5247/api/recipe/to-cart', payload)
      .subscribe({
        next: (response: any) => {
          this.cart = response;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error processing recipe. Please try again.';
          this.loading = false;
        }
      });
  }
}
