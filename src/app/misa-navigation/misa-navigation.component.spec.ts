import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MisaNavigationComponent } from './misa-navigation.component';

describe('MisaNavigationComponent', () => {
  let component: MisaNavigationComponent;
  let fixture: ComponentFixture<MisaNavigationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaNavigationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaNavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
