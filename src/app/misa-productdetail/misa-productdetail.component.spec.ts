import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaProductDetailComponent } from './misa-productdetail.component';

describe('MisaProductdetailComponent', () => {
  let component: MisaProductDetailComponent;
  let fixture: ComponentFixture<MisaProductDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaProductDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaProductDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
