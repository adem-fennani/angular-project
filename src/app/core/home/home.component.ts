import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  showForm: boolean = false;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }
}
