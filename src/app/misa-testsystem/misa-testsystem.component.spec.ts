import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaTestsystemComponent } from './misa-testsystem.component';

describe('MisaTestsystemComponent', () => {
  let component: MisaTestsystemComponent;
  let fixture: ComponentFixture<MisaTestsystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaTestsystemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaTestsystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
