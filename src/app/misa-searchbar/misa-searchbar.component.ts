import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Importiere FormsModule
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { ProductSearchService } from '../services/product-search/product-search.service';
import { SearchMode } from '../services/product-search/product-search.service';

@Component({
  selector: 'app-misa-searchbar',
  standalone: true,
  templateUrl: './misa-searchbar.component.html',
  styleUrls: ['./misa-searchbar.component.css'],
  imports: [CommonModule, FormsModule] // Füge FormsModule hinzu
})
export class MisaSearchbarComponent implements AfterViewInit {
  @ViewChild('searchInput') searchInputRef!: ElementRef<HTMLInputElement>;

  searchQuery: string = ''; // Variable für die Suchanfrage

  constructor(private router: Router, private searchService: ProductSearchService) {}

  isProductTableRoute(): boolean {
    return this.router.url.includes('misa-producttable');
  }

  ngOnInit(): void {
    // Navigation beobachten
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      if (this.isProductTableRoute()) {
        // Fokus leicht verzögert setzen, damit DOM vollständig bereit ist
        setTimeout(() => this.focusSearchInput(), 100);
      }
    });

    this.searchService.focusSearch$.subscribe(() => {
      setTimeout(() => this.focusSearchInput(), 50);
    });
  }

  onSearchChange() {
    // Nur für ProductTable: Query an Service weitergeben
    this.searchService.updateSearchQuery(this.searchQuery);

    // Query in URL als QueryParam mergen (optional, falls nötig)
    this.router.navigate([], {
      queryParams: { search: this.searchQuery },
      queryParamsHandling: 'merge',
    });
  }

  onKeydown(event: KeyboardEvent) {
    console.log('Key pressed:', event.key);
    if (event.key === 'Enter') {
      event.preventDefault();
      console.log('Enter detected! Emitting event...');
      this.searchService.triggerEnterPressed(SearchMode.Viewer);
    }
  }

  focusSearchInput(): void {
    if (this.searchInputRef) {
      const inputEl = this.searchInputRef.nativeElement;
      if (document.activeElement !== inputEl) {
        inputEl.focus();
        // Cursor ans Ende setzen
        const length = inputEl.value.length;
        inputEl.setSelectionRange(length, length);
      }
    }
  }

  ngAfterViewInit() {
    // Wenn die URL auf die Produkttabelle zeigt, Fokus setzen
    if (this.isProductTableRoute()) {
      setTimeout(() => this.focusSearchInput(), 100); // kleiner Delay für Stabilität
    }
  }
}
