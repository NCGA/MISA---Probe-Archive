import { Component, OnInit, OnDestroy } from '@angular/core';
import { MisaSearchbarTestsystemComponent } from '../misa-searchbar-testsystem/misa-searchbar-testsystem.component';
import { RouterOutlet, ActivatedRoute, Router, Params } from '@angular/router';
import { MisaTestsystemDialogComponent } from '../misa-testsystem-dialog/misa-testsystem-dialog.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TestsystemService } from '../services/testsystem/testsystem.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs';

@Component({
  selector: 'app-misa-testsystem',
  standalone: true,
  imports: [
    MisaSearchbarTestsystemComponent, 
    RouterOutlet,
    MatDialogModule,
  ],
  templateUrl: './misa-testsystem.component.html',
  styleUrl: './misa-testsystem.component.css'
})

export class MisaTestsystemComponent implements OnInit, OnDestroy {

  selectedId?: any;
  selectedTestsystem: any;
  private destroy$ = new Subject<void>();

  constructor(private router: Router, private route: ActivatedRoute, private dialog: MatDialog, private testsystemService: TestsystemService) {};

    testsystem: any [] = [];

    ngOnInit() {
      this.route.children
        .filter(child => child.outlet === 'detail')
        .forEach(child => {
          child.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
            const id = +params['id'];
            if (id) {
              this.testsystemService.getTestsystemMitVersionenUndInhouse(id).subscribe(data => {
                this.selectedTestsystem = data;
              });
            } else {
              this.selectedTestsystem = null;
            }
          });
        });
    }

    ngOnDestroy() {
      this.destroy$.next();
      this.destroy$.complete();
    }

    onSelectTestsystem(id: string) {
      this.selectedId = id;
      this.router.navigate(
        [{ outlets: { detail: [id] } }],
        { relativeTo: this.route }
      );
    }

    newTestsystem(){
    const dialogRef = this.dialog.open(MisaTestsystemDialogComponent, {
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.testsystemService.createTestsystem(result).subscribe((neuAngelegt) => {
        this.router.navigate(
          [
            'misa-testsystem',
            { outlets: { detail: [neuAngelegt.id] } }]);
      });
      }
    })
  }
}
