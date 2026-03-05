import { Component } from '@angular/core';
import { SuggestionService } from '../services/suggestion.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent {
  suggestionForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private suggestionService: SuggestionService) {
    this.suggestionForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: ['', Validators.required],
      date: [new Date().toISOString().slice(0,10), Validators.required]
    });
  }

  get f() { return this.suggestionForm.controls; }

  onSubmit(): void {
    this.submitted = true;
    if (this.suggestionForm.invalid) return;
    const value = this.suggestionForm.value;
    this.suggestionService.addSuggestion(value);
    alert('Suggestion ajoutée !');
    this.suggestionForm.reset({ date: new Date().toISOString().slice(0,10) });
    this.submitted = false;
  }
}
