import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';  // Add this
import { SuggestionsRoutingModule } from './suggestions-routing.module';
import { SuggestionsListComponent } from './suggestion-list/suggestion-list.component'; // Correct path
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';

@NgModule({
  declarations: [
    SuggestionsListComponent,
    SuggestionDetailsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,        // Required for ngModel
    RouterModule,       // Required for routerLink
    SuggestionsRoutingModule
  ]
})
export class SuggestionsModule { }