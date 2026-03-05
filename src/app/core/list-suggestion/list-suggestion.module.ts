import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ListSuggestionRoutingModule } from './list-suggestion-routing.module';
import { ListSuggestionComponent } from './list-suggestion.component';

@NgModule({
  declarations: [ListSuggestionComponent],
  imports: [CommonModule, FormsModule, ListSuggestionRoutingModule]
})
export class ListSuggestionModule { }
