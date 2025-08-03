import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MisaProductTableComponent} from './misa-producttable.component';

describe('MisaProducttableComponent', () => {
  let component: MisaProductTableComponent;
  let fixture: ComponentFixture<MisaProductTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisaProductTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaProductTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
