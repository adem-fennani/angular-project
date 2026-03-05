
import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Injectable({
  providedIn: 'root'
})

export class SuggestionService {
  private suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: "Suggestion pour organiser une journée de team building.",
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: "Proposition pour améliorer la gestion des réservations.",
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    }
  ];

  constructor() { }

  addSuggestion(suggestion: Suggestion) {
    suggestion.id = this.suggestions.length + 1;
    this.suggestions.push(suggestion);
  }

  getSuggestions(): Suggestion[] {
    return this.suggestions;
  }

  deleteSuggestion(id: number): void {
    this.suggestions = this.suggestions.filter(s => s.id !== id);
  }

  updateSuggestion(suggestion: Suggestion): void {
    const index = this.suggestions.findIndex(s => s.id === suggestion.id);
    if (index !== -1) {
      this.suggestions[index] = suggestion;
    }
  }
}
