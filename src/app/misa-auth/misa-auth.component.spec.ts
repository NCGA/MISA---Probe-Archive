import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaAuthComponent } from './misa-auth.component';

describe('MisaAuthComponent', () => {
  let component: MisaAuthComponent;
  let fixture: ComponentFixture<MisaAuthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaAuthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaAuthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
