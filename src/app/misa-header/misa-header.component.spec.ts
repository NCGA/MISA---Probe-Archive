import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaHeaderComponent } from './misa-header.component';

describe('MisaHeaderComponent', () => {
  let component: MisaHeaderComponent;
  let fixture: ComponentFixture<MisaHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaHeaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
