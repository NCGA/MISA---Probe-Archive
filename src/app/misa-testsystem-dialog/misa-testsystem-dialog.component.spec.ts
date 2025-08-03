import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaTestsystemDialogComponent } from './misa-testsystem-dialog.component';

describe('MisaTestsystemDialogComponent', () => {
  let component: MisaTestsystemDialogComponent;
  let fixture: ComponentFixture<MisaTestsystemDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaTestsystemDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaTestsystemDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
