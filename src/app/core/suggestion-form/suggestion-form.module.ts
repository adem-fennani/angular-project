import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SuggestionFormRoutingModule } from './suggestion-form-routing.module';
import { SuggestionFormComponent } from './suggestion-form.component';

@NgModule({
  declarations: [SuggestionFormComponent],
  imports: [CommonModule, ReactiveFormsModule, SuggestionFormRoutingModule],
  exports: [SuggestionFormComponent]
})
export class SuggestionFormModule { }
