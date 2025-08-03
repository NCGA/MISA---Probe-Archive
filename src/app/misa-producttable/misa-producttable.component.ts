import { 
  Component, Input, OnChanges, OnInit, QueryList, ViewChildren, ElementRef, 
  AfterViewInit, ChangeDetectorRef, AfterViewChecked
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../services/post/post.service';
import { ProductSearchService } from '../services/product-search/product-search.service';

@Component({
  selector: 'app-misa-producttable',
  standalone: true,
  templateUrl: './misa-producttable.component.html',
  styleUrls: ['./misa-producttable.component.css'],
  imports: [CommonModule, RouterModule]
})
export class MisaProductTableComponent implements OnInit, OnChanges, AfterViewInit, AfterViewChecked {
  @Input() mode: 'editor' | 'viewer' = 'viewer';
  @ViewChildren('rowRef') rowRefs!: QueryList<ElementRef<HTMLTableRowElement>>;

  products: any[] = [];
  filteredProducts: any[] = [];
  selectedRowIndex: number = -1;
  private shouldFocusRow = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private postService: PostService,
    private cdr: ChangeDetectorRef,
    private productSearchService: ProductSearchService
  ) {
    // Mode aus Routing-Daten übernehmen
    this.route.data.subscribe(data => this.mode = data['mode']);
  }

  ngOnInit(): void {
    // Mode erneut sichern (falls noch nicht gesetzt)
    this.route.data.subscribe(data => this.mode = data['mode']);

    // Filter bei Änderung der Query-Parameter aus URL
    this.route.queryParams.subscribe(params => {
      this.filterProducts(params['search'] || '');
    });

    // Filter bei Such-Event von Search-Service
    this.productSearchService.searchQuery$.subscribe(query => {
      this.filterProducts(query);
    });

    // Enter-Taste vom Suchfeld: Fokus auf erste Zeile setzen
    this.productSearchService.enterPressedViewer$.subscribe(() => {
      this.selectedRowIndex = this.filteredProducts.length > 0 ? 0 : -1;
      this.shouldFocusRow = true;
    });

    // Produkte von API laden
    this.postService.getPosts().subscribe(
      data => {
        console.log("Daten von API erhalten:", data);
        this.products = data;
        this.filteredProducts = [...this.products];
      },
      error => {
        console.error("Fehler beim Abrufen der Daten:", error);
      }
    );
  }

  ngOnChanges(): void {
    // Bei Input-Änderung Filter neu anwenden
    this.filterProducts();
  }

  ngAfterViewInit(): void {
    // Fokus anfordern, falls queryParam focusSearch=true gesetzt ist
    this.route.queryParams.subscribe(params => {
      if (params['focusSearch'] === 'true') {
        setTimeout(() => this.productSearchService.triggerFocusRequest(), 0);
      }
    });
  }

  ngAfterViewChecked(): void {
    // Fokus auf ausgewählte Zeile setzen, falls erforderlich
    if (this.shouldFocusRow && this.rowRefs.length > 0) {
      this.setFocusOnSelectedRow();
      this.shouldFocusRow = false;
      this.cdr.detectChanges();
    }
  }

  // Methode zum manuellen Triggern vom Enter der Suchleiste (optional)
  onSearchbarEnter(): void {
    this.selectedRowIndex = this.filteredProducts.length > 0 ? 0 : -1;
    this.shouldFocusRow = true;
  }

  // Filtert Produkte nach Suchbegriff (Suche in name, model, manufacturer, connector)
  filterProducts(query: string = ''): void {
    const lowerQuery = query.toLowerCase();
    this.filteredProducts = this.products.filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.model.toLowerCase().includes(lowerQuery) ||
      product.manufacturer.toLowerCase().includes(lowerQuery) ||
      product.type.toLowerCase().includes(lowerQuery)
    );
  }

  // Setzt den Fokus auf die aktuell selektierte Tabellenzeile
  setFocusOnSelectedRow(): void {
    if (this.selectedRowIndex < 0 || this.rowRefs.length === 0) return;

    setTimeout(() => {
      const row = this.rowRefs.toArray()[this.selectedRowIndex];
      if (row) {
        row.nativeElement.focus();
      }
    }, 0);
  }

  // Navigation zur Produktdetailansicht (Viewer-Modus)
  openProductDetail(productId: number): void {
    console.log('Navigating to productdetail:', productId);
    this.router.navigate(['misa-view-cs', 'misa-productdetail'], { queryParams: { ID: productId } });
  }

  // Navigation zum Produktformular (Editor-Modus -> Bearbeiten)
  openProductForm(productId: number): void {
    console.log('Navigating to product form for ID:', productId);
    this.router.navigate(['misa-editor', 'misa-eingabeformular'], { queryParams: { ID: productId } });
  }

  // Tastatur-Navigation und Enter-Taste für Zeilen
  onRowKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (this.selectedRowIndex < this.filteredProducts.length - 1) {
          this.selectedRowIndex++;
          this.setFocusOnSelectedRow();
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (this.selectedRowIndex > 0) {
          this.selectedRowIndex--;
          this.setFocusOnSelectedRow();
        }
        break;
      case 'Enter':
        if (this.selectedRowIndex >= 0) {
          const selectedProduct = this.filteredProducts[this.selectedRowIndex];
          if (this.mode === 'viewer') {
            this.openProductDetail(selectedProduct.ID);
          } else if (this.mode === 'editor') {
            this.openProductForm(selectedProduct.ID);
          }
        }
        break;
    }
  }
}
