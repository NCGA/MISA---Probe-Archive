import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaFooterComponent } from './misa-footer.component';

describe('MisaFooterComponent', () => {
  let component: MisaFooterComponent;
  let fixture: ComponentFixture<MisaFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaFooterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
