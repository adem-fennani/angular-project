import { Component } from '@angular/core';
import { SuggestionService } from '../services/suggestion.service';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent {

  searchText: string = '';

  suggestions: Suggestion[] = [];

  favorites: Suggestion[] = [];

  editingSuggestion: Suggestion | null = null;

  constructor(private suggestionService: SuggestionService) {
    this.suggestions = this.suggestionService.getSuggestions();
  }

  likeSuggestion(s: Suggestion): void {
    s.nbLikes++;
  }

  addToFavorites(s: Suggestion): void {
  if (!this.favorites.find(f => f.id === s.id)) {
    this.favorites.push(s);
  }
  }

  deleteSuggestion(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette suggestion ?')) {
      this.suggestionService.deleteSuggestion(id);
      this.suggestions = this.suggestionService.getSuggestions();
    }
  }

  startEdit(s: Suggestion): void {
    this.editingSuggestion = { ...s };
  }

  saveEdit(): void {
    if (this.editingSuggestion) {
      this.suggestionService.updateSuggestion(this.editingSuggestion);
      this.suggestions = this.suggestionService.getSuggestions();
      this.editingSuggestion = null;
    }
  }

  cancelEdit(): void {
    this.editingSuggestion = null;
  }

  get filteredSuggestions(): Suggestion[] {
    const q = this.searchText.toLowerCase();
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    );
  }
}
