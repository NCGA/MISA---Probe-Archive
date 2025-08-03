import { Component } from '@angular/core';

@Component({
  selector: 'app-misa-footer',
  standalone: true,
  imports: [],
  templateUrl: './misa-footer.component.html',
  styleUrl: './misa-footer.component.css'
})
export class MisaFooterComponent {
  currentYear: number = new Date().getFullYear();
}
