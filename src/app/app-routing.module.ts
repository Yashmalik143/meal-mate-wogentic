import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecipeComponent } from './recipe/recipe.component';
import { FoodComponent } from './food/food.component';
import { CorporateComponent } from './corporate/corporate.component';

const routes: Routes = [
  { path: 'recipe', component: RecipeComponent },
  { path: 'food', component: FoodComponent },
  { path: 'corporate', component: CorporateComponent },
  { path: '', redirectTo: '/recipe', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
