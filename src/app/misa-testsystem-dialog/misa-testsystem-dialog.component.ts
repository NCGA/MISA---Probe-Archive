import { Component } from '@angular/core';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MisaConfirmDialogComponent } from '../misa-confirm-dialog/misa-confirm-dialog.component';

@Component({
  standalone: true,
  selector: 'misa-testsystem-dialog',
  templateUrl: './misa-testsystem-dialog.component.html',
  styleUrl: './misa-testsystem-dialog.component.css',
  imports: [FormsModule, CommonModule]
})
export class MisaTestsystemDialogComponent {
  modell = '';
  hersteller = '';

  constructor(
    public dialogRef: MatDialogRef<MisaTestsystemDialogComponent>,
    private dialog: MatDialog
  ) {}

      async speichern() {
      const dialogRef = this.dialog.open(MisaConfirmDialogComponent, {
        data: {
          title: 'Bestätigung',
          message: 'Möchten Sie das neue Testsystem wirklich anlegen?',
          confirmText: 'Ja',
          cancelText: 'Nein'
        }
      });

      const confirmed = await dialogRef.afterClosed().toPromise();
      if (confirmed) {
        this.dialogRef.close({ model: this.modell, manufacturer: this.hersteller });
      }
    }

    async abbrechen() {
      const confirmRef = this.dialog.open(MisaConfirmDialogComponent, {
        data: {
          title: 'Abbrechen bestätigen',
          message: 'Wollen Sie das Erstellen wirklich abbrechen?',
          confirmText: 'Ja',
          cancelText: 'Nein'
        }
      });

      const confirmed = await confirmRef.afterClosed().toPromise();

      if (confirmed) {
        this.dialogRef.close();
      }
    }
}
