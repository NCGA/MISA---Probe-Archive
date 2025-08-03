import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule} from '@angular/material/button'

@Component({
  selector: 'app-misa-confirm-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
],
  templateUrl: './misa-confirm-dialog.component.html',
  styleUrl: './misa-confirm-dialog.component.css'
})
export class MisaConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<MisaConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { 
      title?: string,
      message: string,
      confirmText?: string,
      cancelText?: string 
    }
  ) {}

  onConfirm(): void {
    this.dialogRef.close(true); // bestätigt
  }

  onCancel(): void {
    this.dialogRef.close(false); // abgebrochen
  }
}
