import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { ProductSearchService } from '../services/product-search/product-search.service';
import { SearchMode } from '../services/product-search/product-search.service';

@Component({
  selector: 'app-misa-searchbar-testsystem',
  standalone: true,
  templateUrl: './misa-searchbar-testsystem.component.html',
  styleUrls: ['./misa-searchbar-testsystem.component.css'],
  imports: [CommonModule, FormsModule]
})
export class MisaSearchbarTestsystemComponent implements AfterViewInit {
  @ViewChild('searchInput') searchInputRef!: ElementRef<HTMLInputElement>;

  searchQuery: string = '';

  constructor(private router: Router, private searchService: ProductSearchService) {}

  isProductTableRoute(): boolean {
    return this.router.url.includes('misa-testsystem-overview');
  }

  ngOnInit(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      if (this.isProductTableRoute()) {
        setTimeout(() => this.focusSearchInput(), 100);
      }
    });

    this.searchService.focusSearch$.subscribe(() => {
      setTimeout(() => this.focusSearchInput(), 50);
    });
  }

  onSearchChange() {
    // Immer Testsysten-Query updaten
    this.searchService.updateTestsystemQuery(this.searchQuery);
  }

  onKeydown(event: KeyboardEvent) {
    console.log('Key pressed:', event.key);
    if (event.key === 'Enter') {
      event.preventDefault();
      console.log('Enter detected! Emitting event...');
      this.searchService.triggerEnterPressed(SearchMode.Testsystem);
    }
  }

  focusSearchInput(): void {
    if (this.searchInputRef) {
      const inputEl = this.searchInputRef.nativeElement;
      if (document.activeElement !== inputEl) {
        inputEl.focus();
        const length = inputEl.value.length;
        inputEl.setSelectionRange(length, length);
      }
    }
  }

  ngAfterViewInit() {
    if (this.isProductTableRoute()) {
      setTimeout(() => this.focusSearchInput(), 100);
    }
  }
}
