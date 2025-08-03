import { Component } from '@angular/core';
import { MisaNavigationComponent } from "../misa-navigation/misa-navigation.component";

@Component({
  selector: 'app-misa-header',
  standalone: true,
  imports: [MisaNavigationComponent],
  templateUrl: './misa-header.component.html',
  styleUrl: './misa-header.component.css'
})
export class MisaHeaderComponent {

}
