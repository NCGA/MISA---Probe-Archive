import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaTestsystemOverviewComponent } from './misa-testsystem-overview.component';

describe('MisaTestsystemComponent', () => {
  let component: MisaTestsystemOverviewComponent;
  let fixture: ComponentFixture<MisaTestsystemOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaTestsystemOverviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaTestsystemOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
