import { Component, OnChanges, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TestsystemService } from '../services/testsystem/testsystem.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MisaConfirmDialogComponent } from '../misa-confirm-dialog/misa-confirm-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { PostService } from '../services/post/post.service';

@Component({
  selector: 'app-misa-testsystem-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './misa-testsystem-detail.component.html',
  styleUrls: ['./misa-testsystem-detail.component.css']
})
export class MisaTestsystemDetailComponent implements OnInit {
  model: string | null = null;
  testsystem: any | null = null;
  istBearbeitenAktiv = false;
  sondenmodelle: any[]=[];
  newConnector: string = '';

  private testsystemBackup: any;

  constructor(
    private route: ActivatedRoute, 
    private service: TestsystemService, 
    private dialog: MatDialog, 
    private postService: PostService
  ) {}

  ngOnInit() {
    // PostService holen
    this.postService.getPosts().subscribe(data => {
      console.log('Alle Daten:', data);
      this.sondenmodelle = data.filter((item: any) => item.model !== undefined);
      console.log('Gefilterte Sondenmodelle:', this.sondenmodelle);
    });
    if (this.testsystem?.versionen?.length) {
      this.testsystem.versionen.forEach((v: any) => {
        v.showInhouse = false;
        v.showKompat = false;
      });
    }
    
    this.route.params.subscribe(params => {
      const systemId = Number(params['id']); // ID aus Route lesen

      if (systemId) {
        this.service.getTestsystemMitVersionenUndInhouse(systemId).subscribe(data => {
          this.testsystem = data;

          console.log('Geladenes Testsystem', this.testsystem);

          if (this.testsystem?.versionen?.length) {
            this.testsystem.versionen.forEach((v: any, i: number) => {
            console.log(`Version ${i + 1}: compatibilityProductID =`, v.compatibilityProductID);
            });
          }
        });
      }
    });
  }

  toggleInhouse(index: number): void {
    const version = this.testsystem?.versionen?.[index];
    if (version) {
      version.showInhouse = !version.showInhouse;
    }
  }

  toggleKompat(index: number): void {
    const version = this.testsystem?.versionen?.[index];
    if (version) {
      version.showKompat = !version.showKompat;
    }
  }


  getSondenmodellNameById(ids: number[] | number): string[] {
    if (!Array.isArray(ids)) {
      ids = [ids];
    }

    const modelle = this.sondenmodelle.filter(m => ids.includes(Number(m.ID)));

    if (modelle.length > 0) {
      return modelle.map(m => m.name || m.model || 'Undefined');
    } else {
      return ['Unbekannt'];
    }
  }

  speichern(): void {
    const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
      width: '400px',
      data: {
         title: 'Änderung speichern',
         message: 'Wollen Sie die Änderungen wirklich speichern?',
         confirmText: 'Ja',
         cancelText: 'Nein'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        console.log('Testsystem gespeichert:', this.testsystem);
        this.testsystemBackup = null;
        this.istBearbeitenAktiv = false;
      } else {
        console.log('Speichern abgebrochen');
      }
    });  
  }

  bearbeiten(): void {
    this.testsystemBackup = JSON.parse(JSON.stringify(this.testsystem))
    this.istBearbeitenAktiv = true;
  }

  abbrechen() {
    const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
    data: {
      title: 'Änderungen verwerfen?',
      message: 'Ihre ungespeicherten Änderungen gehen verloren. Möchten Sie wirklich abbrechen?',
      confirmText: 'Verwerfen',
      cancelText: 'Zurück'
    }
  });

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
          if (this.testsystemBackup) {
          this.testsystem = JSON.parse(JSON.stringify(this.testsystemBackup));
          }
          this.istBearbeitenAktiv = false;
      }
    })
  }

  neueVersion() {
    if (!this.testsystem) return;
    const systemId = this.testsystem.id;

    // Beispiel-Daten für die neue Version mit einem leeren Inhouse-Eintrag
    const versionData = {
      version: '',
      hardware:'',
      software:'',
      bildgebung: '',
      doppler: '',
      artikelkurzbezeichnung: '',
      bezeichnung: '',
      inhouseSystems: [
        { seriennummer: '', location: '', zustand: '' }
      ]
    };

    this.service.addVersionToSystem(systemId, versionData).subscribe(newVersion => {
      if (newVersion) {
        if (!this.testsystem.versionen) {
          this.testsystem.versionen = [];
        }
        this.testsystem.versionen.push(newVersion);
        this.istBearbeitenAktiv = true;
      }
    });
  }

  addConnector(version: any, connector: string) {
    if (connector && connector.trim()) {
      version.connectors = version.connectors || [];
      version.connectors.push(connector.trim());
      this.newConnector = '';
    }
  }

  removeConnector(version: any, index: number) {
    version.connectors.splice(index, 1);
  }
}

