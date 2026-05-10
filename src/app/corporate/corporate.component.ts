import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-corporate',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>💼 Corporate Food Budget Dashboard</h2>
      <p>Track team spending, manage budgets, schedule meals</p>

      <div class="controls">
        <label>Employee ID:</label>
        <input [(ngModel)]="employeeId" name="employeeId" placeholder="emp1, emp2, emp3" />
        <button (click)="fetchBudget()">Load Budget</button>
      </div>

      <div *ngIf="budget" class="budget-card">
        <h3>📊 {{ budget.employeeId }} - Monthly Budget</h3>

        <div class="budget-bar">
          <div class="spent" [style.width.%]="(budget.spent / budget.monthlyBudget) * 100"></div>
        </div>

        <div class="budget-stats">
          <div class="stat">
            <span>Monthly Budget</span>
            <strong>₹{{ budget.monthlyBudget }}</strong>
          </div>
          <div class="stat">
            <span>Spent</span>
            <strong style="color: #d32f2f;">₹{{ budget.spent }}</strong>
          </div>
          <div class="stat">
            <span>Remaining</span>
            <strong style="color: #388e3c;">₹{{ budget.remaining }}</strong>
          </div>
          <div class="stat">
            <span>Orders</span>
            <strong>{{ budget.orderCount }}</strong>
          </div>
        </div>
      </div>

      <div class="features">
        <h3>🎯 Features</h3>
        <ul>
          <li>✅ <strong>Individual Budgets:</strong> ₹5,000/month per employee</li>
          <li>✅ <strong>Spend Tracking:</strong> Real-time deduction on each order</li>
          <li>✅ <strong>Group Orders:</strong> Bulk order for teams with admin approval</li>
          <li>✅ <strong>Meal Plans:</strong> Auto-order lunch every weekday</li>
          <li>✅ <strong>Expense Reports:</strong> GST invoices & spending analytics</li>
          <li>✅ <strong>Notifications:</strong> Alert when budget is 80% used</li>
        </ul>
      </div>

      <div *ngIf="error" class="error">{{ error }}</div>
    </div>
  `,
  styles: [`
    .container { max-width: 700px; margin: 20px auto; padding: 20px; background: #f9f9f9; border-radius: 8px; }
    h2 { color: #333; }
    p { color: #666; margin-bottom: 20px; }
    .controls { display: flex; gap: 10px; margin-bottom: 20px; }
    input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 4px; }
    button { padding: 10px 20px; background: #2196f3; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
    button:hover { background: #1976d2; }
    .budget-card { background: white; padding: 25px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-bottom: 20px; }
    .budget-card h3 { margin-top: 0; color: #333; }
    .budget-bar { height: 30px; background: #e0e0e0; border-radius: 15px; overflow: hidden; margin-bottom: 20px; }
    .spent { height: 100%; background: linear-gradient(90deg, #ff9800, #f44336); transition: width 0.3s; }
    .budget-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; }
    .stat { background: #f5f5f5; padding: 15px; border-radius: 8px; text-align: center; }
    .stat span { display: block; color: #666; font-size: 12px; margin-bottom: 5px; }
    .stat strong { display: block; font-size: 20px; color: #333; }
    .features { background: white; padding: 20px; border-radius: 8px; }
    .features ul { list-style: none; padding: 0; }
    .features li { padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; }
    .error { color: #d32f2f; padding: 15px; background: #ffebee; border-radius: 4px; margin-top: 20px; }
  `]
})
export class CorporateComponent implements OnInit {
  employeeId = 'emp1';
  budget: any = null;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchBudget();
  }

  fetchBudget() {
    this.error = '';
    this.http.get(`http://localhost:5247/api/corporate/budget/${this.employeeId}`)
      .subscribe({
        next: (response: any) => {
          this.budget = response;
        },
        error: (err) => {
          this.error = 'Employee not found. Try: emp1, emp2, emp3';
        }
      });
  }
}
