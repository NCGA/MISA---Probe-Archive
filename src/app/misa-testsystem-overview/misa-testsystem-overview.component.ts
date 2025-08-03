import { Component, ViewChildren, QueryList, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestsystemService } from '../services/testsystem/testsystem.service';
import { ActivatedRoute, Router, TitleStrategy } from '@angular/router';
import { ProductSearchService } from '../services/product-search/product-search.service';
import { filter, map } from 'rxjs/operators';
import { SearchMode } from '../services/product-search/product-search.service';

@Component({
  selector: 'app-misa-testsystem-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './misa-testsystem-overview.component.html',
  styleUrl: './misa-testsystem-overview.component.css'
})
export class MisaTestsystemOverviewComponent {
  @ViewChildren('rowRef') rowRefs!: QueryList<ElementRef<HTMLTableRowElement>>;
  @ViewChild('searchInput') searchInputRef?: ElementRef<HTMLInputElement>;
  @Input() mode: SearchMode = SearchMode.Testsystem

  constructor(
    private service: TestsystemService,
    private router: Router,
    private route: ActivatedRoute,
    private productSearchService: ProductSearchService
  ) {}

  testsystem: any[] = [];
  selectedRowIndex: number = -1;
  enterPressedCount = 0;

  ngOnInit() {
    console.log('🔍 LOG: ngOnInit() gestartet');

    this.productSearchService.setMode(SearchMode.Testsystem);
    console.log('🔍 LOG: Modus auf testsystem gesetzt');

    this.productSearchService.testsystemSearchQuery$.subscribe((query) => {
      console.log('🔍 LOG: Neue Suchanfrage empfangen:', query);

      this.testsystem = this.service.getAllMitInhouse();
      console.log('🔍 LOG: Alle Systeme mit Inhouse-Daten geladen', this.testsystem);

      console.log('🔍 LOG: Gefilterte Systeme:', this.testsystem.length);
      this.selectedRowIndex = -1;
      this.enterPressedCount = 0;
    });

    this.service.reload$.subscribe(() => {
      console.log('🔄 Reload-Signal empfangen – Daten neu laden');
      const allSystems = this.service.getAll();
      this.testsystem = allSystems;
      this.selectedRowIndex = -1;
      this.enterPressedCount = 0;
    });

    this.productSearchService.enterPressedTestsystem$
      .pipe(filter(() => this.mode === SearchMode.Testsystem))
      .subscribe(() => {
        console.log('🔍 LOG: enterPressed$ ausgelöst');

        if (this.testsystem.length === 0) {
          console.log('🔍 LOG: Keine Systeme gefunden → kein Fokuswechsel');
          return;
        }

        if (this.enterPressedCount === 0) {
          console.log('🔍 LOG: Erste Enter-Taste → Zeile 0 markieren');
          this.selectedRowIndex = 0;
          this.enterPressedCount++;
          this.setFocusOnSelectedRow();
        } else {
          console.log('🔍 LOG: Zweiter Enter → Auswahl starten');
          if (this.selectedRowIndex >= 0 && this.selectedRowIndex < this.testsystem.length) {
            this.onSelect(this.testsystem[this.selectedRowIndex]);
          }
        }
      });
  }


  setFocusOnSelectedRow(): void {
    if (this.selectedRowIndex < 0 || this.rowRefs.length === 0) return;

    setTimeout(() => {
      // Suchinput ausblenden
      this.searchInputRef?.nativeElement.blur();

      const row = this.rowRefs.toArray()[this.selectedRowIndex];
      if (row && row.nativeElement) {
        row.nativeElement.focus();
      }
    }, 0);
  }

  isFocusInsideTable(): boolean {
    const activeElement = document.activeElement;
    if (!activeElement) return false;

    // Prüfe, ob das aktive Element eine der Zeilen ist
    const focusedInRows = this.rowRefs.some(row => row.nativeElement === activeElement);
    console.log('🔍 LOG: Fokus in einer Tabellenzeile:', focusedInRows);
    return focusedInRows;
  }

  onRowKeydown(event: KeyboardEvent): void {
    console.log('🔍 LOG: Tastendruck in Zeile:', event.key);

    if (!this.isFocusInsideTable()) {
      console.log('🔍 LOG: Kein Fokus in Tabelle, Ignorieren');
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (this.selectedRowIndex < this.testsystem.length - 1) {
          this.selectedRowIndex++;
          console.log('🔍 LOG: Auswahl nach unten:', this.selectedRowIndex);
          this.setFocusOnSelectedRow();
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (this.selectedRowIndex > 0) {
          this.selectedRowIndex--;
          console.log('🔍 LOG: Auswahl nach oben:', this.selectedRowIndex);
          this.setFocusOnSelectedRow();
        }
        break;
      case 'Enter':
        console.log('🔍 LOG: Enter gedrückt in Zeile:', this.selectedRowIndex);
        if (this.selectedRowIndex >= 0 && this.selectedRowIndex < this.testsystem.length) {
          this.onSelect(this.testsystem[this.selectedRowIndex]);
        }
        break;
    }
  }

  onSelect(ts: any) {
    console.log('🔍 LOG: Auswahl eines Elements:', ts);
    this.router.navigate(
      [
        '/misa-testsystem',
        {
          outlets: {
            detail: [ts.id]
          }
        }
      ],
      { relativeTo: this.route }
    );
  }
}
