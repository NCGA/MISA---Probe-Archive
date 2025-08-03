import { Component, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatDialogModule } from '@angular/material/dialog';
import { NavigationEnd, Router } from '@angular/router'; 
import { MisaHeaderComponent } from './misa-header/misa-header.component';
import { FormsModule } from '@angular/forms'; /*Standalone Komponenten müssen auch in anderen Anwendungen Zugang auf die Funktionalitäten haben*/
import { CommonModule } from '@angular/common';
import { MisaFooterComponent } from "./misa-footer/misa-footer.component"; /** Standard Funktionalitäten - Listen, Bedingungen, etc. */
import { MatTabsModule } from '@angular/material/tabs'
import { MisaNavigationComponent } from './misa-navigation/misa-navigation.component';
import { PostService } from './services/post/post.service';
import { PushService } from './services/push/push.service';
import { filter } from 'rxjs';


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [
    CommonModule,
    RouterOutlet,
    MisaHeaderComponent,
    FormsModule,
    MisaFooterComponent,
    MatTabsModule,
    MatDialogModule,


]
})
export class AppComponent implements OnInit{
  title = 'misa-app';
  posts: any[]=[];
  isAuthRoute = false;

  constructor(private postService:PostService, private router: Router) {}
  
    ngOnInit() {
  
      this.postService.getPosts().subscribe(
        (data: any) => {
          this.posts = data; // Speichert die erhaltenen Daten in der Variable
          console.log(this.posts); // Debug: Prüfen, ob Daten ankommen
        },
        (error) => {
          console.error('Fehler beim Abrufen der Daten:', error);
        }
      );

    // Beobachte die Route
      this.router.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe((event: any) => {
          this.isAuthRoute = event.url.includes('/auth'); // anpassen, wenn du z. B. /login nutzt
        });
  }
}
