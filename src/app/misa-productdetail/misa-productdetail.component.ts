import { Component, OnChanges, OnInit, HostListener, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PushService } from '../services/push/push.service';
import { Location } from '@angular/common';
import { TestsystemService } from '../services/testsystem/testsystem.service';
import { MisaCompatibilityDialogComponent } from '../misa-compatibility-dialog/misa-compatibility-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { MisaConfirmDialogComponent } from '../misa-confirm-dialog/misa-confirm-dialog.component'; 

//import { AuthService } from '../services/auth/auth.service'; //SiHa

@Component({
  selector: 'app-misa-productdetail',
  standalone: true,
  templateUrl: './misa-productdetail.component.html',
  styleUrls: ['./misa-productdetail.component.css'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class MisaProductDetailComponent implements OnInit {
  productId!: number; 
  product: any = null;

  testsystemeSonde: any = null;

  isEditing = false;
  canEdit = false; // Zugriffsrechte prüfen

  activeTab: string = 'overview'; //aktiver Overview Tab

  @ViewChild('ProductTable')table!: ElementRef<HTMLTableElement>;

  private originalProduct: any = null; // Zum Zurücksetzen bei Abbrechen

  constructor(
    private route: ActivatedRoute, 
    private postDetailService: PushService,
    private router: Router,
    private testsystemService: TestsystemService,
    private dialog: MatDialog
    //private authService: AuthService //SiHa
  ) {}

  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: KeyboardEvent){
    event.preventDefault();

    this.router.navigate(['misa-view-cs','misa-producttable'], {queryParams: {focusSearch: 'true'}});
  }

  ngOnInit(): void {
    this.canEdit = true; //für den Übergang zum Testen
    //this.canEdit = this.authService.currentUserRole === 'admin';

    this.route.queryParams.subscribe(params => {
      const idFromParamsRaw = params['ID'];
      const idFromParams = Number(idFromParamsRaw);

      if (idFromParamsRaw === undefined || isNaN(idFromParams)) {
        console.error("Keine gültige ID in den Query-Parametern!");
        return;
      }

      this.loadProductDetails(idFromParams);
    });
  }

  loadProductDetails(id: number) {
    this.postDetailService.getProductDetailsById(id).subscribe(
      data => {
        this.product = data;
        this.productId = data.ID;
        this.originalProduct = JSON.parse(JSON.stringify(data));
        this.isEditing = false;

        if(this.productId) {
          console.log("Geladene SondenId:", this.productId); // Hier die richtige ID
          this.loadTestsystemeSonde(this.productId);
        } else {
          this.testsystemeSonde = [];
        }
      },
      (error:any) => {
        console.error("Fehler beim Laden der Produktdetails:", error);
      }
    );
  }

  loadTestsystemeSonde(sondenId: number) {
    console.log('Lade Testsysteme für sonden-Id: ', sondenId);
    this.testsystemService.getTestsystemeMitEinheitenZurSonde(sondenId).subscribe(result => {
      console.log('Kompatible Testsysteme inkl. Einheiten', result);
      this.testsystemeSonde = result;
    });
  }

  enableEdit() {
    if (this.canEdit) {
      this.isEditing = true;
    } else {
      alert("Du hast keine Berechtigung, dieses Produkt zu bearbeiten.");
    }
  }

  cancelEdit() {
    const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
      data: {
        title: 'Änderungen verwerfen?',
        message: 'Ihre ungespeicherten Änderungen gehen verloren. Möchten Sie wirklich abbrechen?',
        confirmText: 'Verwerfen',
        cancelText: 'Zurück'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Nutzer hat das Verwerfen bestätigt
        this.product = JSON.parse(JSON.stringify(this.originalProduct));
        this.isEditing = false;
      }
      // Wenn nicht bestätigt, bleibt man im Bearbeitungsmodus
    });
  }

  saveChanges() {
    const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
      width: '400px',
      data: { message: 'Möchten Sie die Änderungen wirklich speichern?' }
    });
    dialogRef.afterClosed().subscribe(result => {
        if (result === true) {
          // Der Nutzer hat bestätigt -> Speichern durchführen
          this.postDetailService.updateProduct(this.product).subscribe(
            () => {
              alert("Änderungen wurden gespeichert.");
              this.loadProductDetails(this.productId);
              this.isEditing = false;
            },
            (error:any) => {
              console.error("Fehler beim Speichern:", error);
              alert("Speichern fehlgeschlagen.");
            }
          );
        } else {
          // Nutzer hat abgebrochen
          console.log("Speichern abgebrochen.");
        }
      });
    }

    switchToOverview(){
      this.activeTab = 'overview';
    };

  //Kompatibilitäts Dialog
  openCompatibilityDialog() {
    this.dialog.open(MisaCompatibilityDialogComponent, {
      width: '800px',
      data: {
        modus: 'sondeToSystem',         // oder später dynamisch
        sondenId: this.productId        // ID der aktuellen Sonde
      }
    });
  }

  //Bearbeiten der Testgeräte
    enableUnitEdit(unit: any) {
      unit._backup = JSON.parse(JSON.stringify(unit)); // Kopie erstellen
      unit.isEditing = true;
    }

    saveUnit(unit: any) {
      // Daten speichern (z.B. API-Call)
      // this.unitService.update(unit).subscribe(...)

      // Dialog öffnen
      const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
        width: '400px',
        data: {
          message: 'Änderungen wurden erfolgreich gespeichert.'
        }
      });

      dialogRef.afterClosed().subscribe(result => {
        // Optional: hier kannst du prüfen, ob der Dialog bestätigt wurde
        unit.isEditing = false; // Bearbeitungsmodus verlassen
      });
    }

      cancelUnitEdit(unit: any) {
        const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
          data: {
            title: 'Änderungen verwerfen?',
            message: 'Ihre ungespeicherten Änderungen gehen verloren. Möchten Sie wirklich abbrechen?',
            confirmText: 'Verwerfen',
            cancelText: 'Zurück'
          }
        }).afterClosed().subscribe(result => {
          if(result) {
            Object.assign(unit, unit._backup);
            delete unit._backup; // Sicherung löschen
            unit.isEditing = false;
          }
        });
        // Optional: Ursprünglichen Zustand wiederherstellen, z.B. mit einer Kopie
    }

}
