import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion: any = null;
  isAccessDenied: boolean = false;
  
  // Toutes les suggestions (acceptées et non acceptées)
  allSuggestions = [
    { 
      id: 1,
      title: 'Idée 1 - Acceptée', 
      description: 'Description courte 1', 
      fullDescription: 'Description DÉTAILLÉE de l\'idée 1. Cette suggestion a été acceptée car elle améliore la vie sportive des employés...',
      category: 'Sport', 
      date: new Date('2024-01-15'), 
      status: 'acceptee',
      likes: 0,
      isFavorite: false,
      author: 'Jean Dupont',
      priority: 'Haute',
      budget: '5000 €',
      deadline: '2024-06-30'
    },
    { 
      id: 2,
      title: 'Idée 2 - En attente', 
      description: 'Nouveau logiciel', 
      fullDescription: 'Proposition d\'un nouveau logiciel de gestion...',
      category: 'Tech', 
      date: new Date('2024-02-20'), 
      status: 'en_attente',
      likes: 2,
      isFavorite: false,
      author: 'Marie Martin',
      priority: 'Moyenne'
    },
    { 
      id: 3,
      title: 'Idée 3 - Refusée', 
      description: 'Uniforme obligatoire', 
      fullDescription: 'Proposition d\'uniforme pour tous les employés...',
      category: 'Mode', 
      date: new Date('2024-01-10'), 
      status: 'refusee',
      likes: 1,
      isFavorite: false,
      author: 'Sophie Bernard',
      reason: 'Budget insuffisant'
    },
    { 
      id: 4,
      title: 'Idée 4 - Acceptée', 
      description: 'Formation continue', 
      fullDescription: 'Mise en place d\'un programme de formation continue pour tous les employés...',
      category: 'Éducation', 
      date: new Date('2024-03-10'), 
      status: 'acceptee',
      likes: 5,
      isFavorite: true,
      author: 'Pierre Leroy',
      priority: 'Basse',
      budget: '10000 €',
      deadline: '2024-12-31'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    
    if (idParam) {
      const id = +idParam;
      this.suggestion = this.allSuggestions.find(s => s.id === id);
      
      // VÉRIFICATION : si la suggestion existe mais n'est PAS acceptée
      if (this.suggestion && this.suggestion.status !== 'acceptee') {
        this.isAccessDenied = true;
      }
      
      // Si la suggestion n'existe pas du tout
      if (!this.suggestion) {
        this.isAccessDenied = true;
      }
    }
  }

  goBack() {
    this.router.navigate(['/suggestions']);
  }
}