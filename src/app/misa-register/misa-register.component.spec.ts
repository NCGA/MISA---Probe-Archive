import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MisaRegisterComponent } from './misa-register.component';

describe('MisaRegisterComponent', () => {
  let component: MisaRegisterComponent;
  let fixture: ComponentFixture<MisaRegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaRegisterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
