import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaConfirmDialogComponent } from './misa-confirm-dialog.component';

describe('MisaConfirmDialogComponent', () => {
  let component: MisaConfirmDialogComponent;
  let fixture: ComponentFixture<MisaConfirmDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaConfirmDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaConfirmDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
