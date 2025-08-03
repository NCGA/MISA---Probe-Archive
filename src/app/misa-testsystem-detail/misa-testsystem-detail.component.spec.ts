import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaTestsystemDetailComponent } from './misa-testsystem-detail.component';

describe('MisaTestsystemDetailComponent', () => {
  let component: MisaTestsystemDetailComponent;
  let fixture: ComponentFixture<MisaTestsystemDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaTestsystemDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaTestsystemDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
