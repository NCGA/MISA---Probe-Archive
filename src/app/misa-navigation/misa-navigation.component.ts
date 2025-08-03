import { Component } from '@angular/core';
import { Router, NavigationEnd, RouterModule } from '@angular/router';

@Component({
  selector: 'app-misa-navigation',
  standalone: true,
  templateUrl: './misa-navigation.component.html',
  styleUrls: ['./misa-navigation.component.css'],
  imports: [RouterModule]
})
export class MisaNavigationComponent {
  menuOpen: boolean = false;

  constructor(private router: Router) {
    // Schließe das Menü bei jedem Routenwechsel
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.menuOpen = false;
      }
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    console.log('Menu open:', this.menuOpen); // Überprüfe den Status
  }
}
