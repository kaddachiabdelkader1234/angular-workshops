import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-suggestions-list',  // Updated selector
  templateUrl: './suggestion-list.component.html',
  styleUrls: ['./suggestion-list.component.css']
})
export class SuggestionsListComponent {  // Renamed from ListSuggestionComponent

  searchText: string = '';

  suggestions = [
    { 
      id: 1,
      title: 'Idée 1 - Acceptée', 
      description: 'Description 1', 
      category: 'Sport', 
      date: new Date(), 
      status: 'acceptee',
      likes: 0,
      isFavorite: false
    },
    { 
      id: 2,
      title: 'Idée 2 - En attente', 
      description: 'Description 2', 
      category: 'Tech', 
      date: new Date(), 
      status: 'en_attente',
      likes: 2,
      isFavorite: false
    },
    { 
      id: 3,
      title: 'Idée 3 - Refusée', 
      description: 'Description 3', 
      category: 'Mode', 
      date: new Date(), 
      status: 'refusee',
      likes: 1,
      isFavorite: false
    },
    { 
      id: 4,
      title: 'Idée 4 - Acceptée', 
      description: 'Description 4', 
      category: 'Éducation', 
      date: new Date(), 
      status: 'acceptee',
      likes: 5,
      isFavorite: true
    },
    { 
      id: 5,
      title: 'Idée 5 - Acceptée', 
      description: 'Description 5', 
      category: 'Santé', 
      date: new Date(), 
      status: 'acceptee',
      likes: 3,
      isFavorite: false
    }
  ];

  constructor(private router: Router) {}

  get filteredSuggestions() {
    if (!this.searchText) return this.suggestions;
    
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  like(s: any) {
    s.likes++;
  }

  addToFavorites(s: any) {
    s.isFavorite = !s.isFavorite;
  }
}