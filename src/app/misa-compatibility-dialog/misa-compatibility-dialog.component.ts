import { Component, OnInit, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TestsystemService } from '../services/testsystem/testsystem.service';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MisaConfirmDialogComponent } from '../misa-confirm-dialog/misa-confirm-dialog.component';

@Component({
  selector: 'app-misa-compatibility-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatExpansionModule, MatCheckboxModule],
  templateUrl: './misa-compatibility-dialog.component.html',
  styleUrls: ['./misa-compatibility-dialog.component.css']  // Korrektur: styleUrls statt styleUrl
})
export class MisaCompatibilityDialogComponent implements OnInit {
  modus!: 'sondeToSystem' | 'systemToSonde';
  sondenId?: number;
  testsystemId?: number;
  alleTestsysteme: any[] = [];
  choosedVersionIds: number[] = [];
  speichernErfolg: boolean | null = null;
  speichernFehler: string | null = null;
  ausgeklappteSysteme: number[] = [];
  versionId?: number;
  choosedSystemIds: number[] = [];

  filterHersteller: string = '';
  filterModell: string = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private testsystemService: TestsystemService,
    public dialogRef: MatDialogRef<MisaCompatibilityDialogComponent>,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.modus = this.data.modus;
    console.log('Dialog-Daten:', this.data);
    if (this.modus === 'sondeToSystem') {
      this.sondenId = this.data.sondenId;

      if (this.sondenId !== undefined) {
        this.ladeTestsystemeMitKompatibilitaet(this.sondenId);
      }
    }
    // Für systemToSonde kannst du später analog hinzufügen
  }

  ladeTestsystemeMitKompatibilitaet(sondenId: number) {
    console.log('ladeTestsystemeMitKompatibilitaet wurde aufgerufen mit Sonde-ID:', sondenId);
    this.testsystemService.getAllTestsystemeMitKompatibilitaet(Number(sondenId)).subscribe(data => {
      console.log('Alle Testsysteme mit Kompatibilität:', data);
      this.alleTestsysteme = data;

      // Alle kompatiblen Versionen sammeln
      this.choosedVersionIds = [];
      this.alleTestsysteme.forEach(system => {
        if (system.versionen) {
          system.versionen.forEach((version: any) => {
            console.log('Version-ID:', version.id, 'Kompatibel:', version.kompatibel);
            if (version.kompatibel) {
              this.choosedVersionIds.push(Number(version.id));
            }
          });
        }
      });
      this.speichernErfolg = null;
      this.speichernFehler = null;
    });
  }

  ladeVersionen(systemId: number) {
    const system = this.alleTestsysteme.find(s => s.id === systemId);
    if (system && system.versionen && system.versionen.length > 0) {
      // Bereits geladen, nichts tun
      return;
    }
    this.testsystemService.getTestsystemMitVersionenUndInhouse(systemId).subscribe(data => {
      if (system) {
        system.versionen = data.versionen;
        system.inhouse = data.inhouse;
      }
    });
  }

  toggleVarianten(systemId: number) {
    const index = this.ausgeklappteSysteme.indexOf(systemId);
    if (index > -1) {
      // System ist offen, jetzt schließen
      this.ausgeklappteSysteme.splice(index, 1);
    } else {
      // System ist geschlossen, jetzt öffnen und Versionen laden
      this.ausgeklappteSysteme.push(systemId);
      this.ladeVersionen(systemId);
    }
    this.ausgeklappteSysteme = [...this.ausgeklappteSysteme];
  }

  toggleAuswahl(id: number) {
    const index = this.choosedVersionIds.indexOf(id);
    if (index > -1) {
      this.choosedVersionIds.splice(index, 1);
    } else {
      this.choosedVersionIds.push(id);
    }
    this.choosedVersionIds = [...this.choosedVersionIds];
  }

  speichern() {
      const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
        width: '400px',
        data: {
          title: 'Kompatibilität speichern',
          message: 'Möchten Sie die Änderungen wirklich speichern?',
          confirmText: 'Ja',
          cancelText: 'Nein'
        }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result === true) {
          this.speichernDurchfuehren();
        }
      });
    }

    private speichernDurchfuehren() {
      if (this.modus === 'sondeToSystem') {
        if (this.sondenId === undefined) {
          console.warn('Keine Sonde ausgewählt!');
          return;
        }

        this.testsystemService
          .TestsystemToProduct(this.sondenId, this.choosedVersionIds)
          .subscribe({
            next: (response) => {
              console.log('Zuweisung abgeschlossen:', response);
              this.dialogRef.close(this.choosedVersionIds);
            },
            error: (err) => {
              console.error('Fehler beim Speichern:', err);
              this.speichernFehler = 'Speichern fehlgeschlagen: ' + err.message;
            }
          });
      }
    }

    abbrechen() {
      const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
        data: {
          title: 'Abbrechen bestätigen',
          message: 'Möchten Sie den Vorgang wirklich abbrechen? Nicht gespeicherte Änderungen gehen verloren.',
          confirmText: 'Ja',
          cancelText: 'Nein'
        }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result === true) {
          this.dialogRef.close();  // Dialog schließen, wenn bestätigt
        }
        // Sonst nichts tun
      });
    }

  onSystemCheckboxChange(event: any, system: any): void {
    if (event.checked) {
      this.choosedSystemIds.push(system.id);
      // Alle Versionen dieses Systems abwählen
      system.versionen?.forEach((v: any) => {
        this.choosedVersionIds = this.choosedVersionIds.filter(id => id !== v.id);
      });
    } else {
      this.choosedSystemIds = this.choosedSystemIds.filter(id => id !== system.id);
    }
  }

  hasCheckedVersion(system: any): boolean {
    if (!system.versionen) return false;
    return system.versionen.some((v: any) => this.choosedVersionIds.includes(v.id));
  }

  gefilterteTestsysteme(): any[] {
    return this.alleTestsysteme.filter(system => {
      const hersteller = system.manufacturer ? system.manufacturer.toLowerCase() : '';
      const modell = system.model ? system.model.toLowerCase() : '';
      return hersteller.includes(this.filterHersteller.toLowerCase()) && modell.includes(this.filterModell.toLowerCase());
    });
  }

  onCheckboxChange(event: any, version: any, system: any): void {
    if (event.checked) {
      this.choosedVersionIds.push(version.id);
      // System abwählen, wenn eine Version gewählt wird
      this.choosedSystemIds = this.choosedSystemIds.filter(id => id !== system.id);
    } else {
      this.choosedVersionIds = this.choosedVersionIds.filter(id => id !== version.id);
    }
  }
}
