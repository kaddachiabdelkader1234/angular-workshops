import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './core/home/home.component';
import { NotfoundComponent } from './core/notfound/notfound.component';

const routes: Routes = [
  // Default route → redirect to /home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Static routes
  { path: 'home', component: HomeComponent },
  
  { path: 'listSuggestion', redirectTo: 'suggestions' },
  
  // Lazy loaded modules
  { 
    path: 'suggestions', 
    loadChildren: () => import('./features/suggestions/suggestions.module').then(m => m.SuggestionsModule) 
  },
  { 
    path: 'users', 
    loadChildren: () => import('./features/users/users.module').then(m => m.UsersModule) 
  },

  // Wildcard route → NotFound
  { path: '**', component: NotfoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }