import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

// enum außerhalb der Klasse definieren
export enum SearchMode {
  Viewer = 'viewer',
  Testsystem = 'testsystem'
}

@Injectable({
  providedIn: 'root'  // Service wird als Singleton im Root-Injektor bereitgestellt
})
export class ProductSearchService {
  // BehaviorSubject speichert den aktuellen Suchbegriff und sendet ihn an alle Subscriber
  private searchQuerySubject = new BehaviorSubject<string>(''); 

  // BehaviorSubject für die US-Systeme
  private testsystemSearchQuery = new BehaviorSubject<string>('');

  // Subject für Enter-Tasten-Ereignisse im Suchfeld (keine Anfangswerte)
  private enterPressedViewerSubject = new Subject<void>();
  private enterPressedTestsystemSubject = new Subject<void>();

  // Subject, um eine Fokussierung des Suchfelds anzufordern
  private focusSearchSubject = new Subject<void>();

  // BehaviorSubject für den Modus (viewer oder testsystem)
  private modeSubject = new BehaviorSubject<SearchMode>(SearchMode.Viewer);

  // Öffentlich zugängliche Observables (readonly)
  readonly searchQuery$ = this.searchQuerySubject.asObservable();
  readonly testsystemSearchQuery$ = this.testsystemSearchQuery.asObservable();
  readonly enterPressedViewer$ = this.enterPressedViewerSubject.asObservable();
  readonly enterPressedTestsystem$ = this.enterPressedTestsystemSubject.asObservable();
  readonly focusSearch$ = this.focusSearchSubject.asObservable();
  readonly mode$ = this.modeSubject.asObservable();

  // Methoden

  setMode(mode: SearchMode) {
    this.modeSubject.next(mode);
  }

  updateTestsystemQuery(query: string) {
    this.testsystemSearchQuery.next(query);
  }
  
  updateSearchQuery(query: string) {
    this.searchQuerySubject.next(query);
  }

  triggerEnterPressed(mode: SearchMode) {
    if(mode === SearchMode.Viewer) {
      this.enterPressedViewerSubject.next();
    } else {
      this.enterPressedTestsystemSubject.next();
    }
  }

  triggerFocusRequest() {
    this.focusSearchSubject.next();
  }
}
