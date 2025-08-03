import { Component, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MisaSearchbarComponent } from '../misa-searchbar/misa-searchbar.component';
import { MisaProductTableComponent } from '../misa-producttable/misa-producttable.component';

@Component({
  selector: 'app-view-cs',
  standalone: true,
  imports: [
    RouterOutlet,
    MisaSearchbarComponent,
],
  templateUrl: './view-cs.component.html',
  styleUrl: './view-cs.component.css'
})
export class ViewCSComponent {
 
}
