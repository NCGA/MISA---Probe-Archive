import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaCompatibilityDialogComponent } from './misa-compatibility-dialog.component';

describe('MisaCompatibilityDialogComponent', () => {
  let component: MisaCompatibilityDialogComponent;
  let fixture: ComponentFixture<MisaCompatibilityDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaCompatibilityDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaCompatibilityDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
