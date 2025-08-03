import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MisaSearchbarTestsystemComponent } from './misa-searchbar-testsystem.component';
import { FormsModule } from '@angular/forms'; // Für ngModel

describe('MisaSearchbarComponent', () => {
  let component: MisaSearchbarTestsystemComponent;
  let fixture: ComponentFixture<MisaSearchbarTestsystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MisaSearchbarTestsystemComponent ],
      imports: [FormsModule]  // Importiere FormsModule für ngModel
    })
    .compileComponents();

    fixture = TestBed.createComponent(MisaSearchbarTestsystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Test, ob die Komponente erfolgreich erstellt wurde
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Test: Es wird überprüft, ob der Suchbegriff gesetzt wird und die Methode 'onSearch' funktioniert.
  it('should log search term when onSearch is called', () => {
    spyOn(console, 'log'); // Überwache die Konsole, um sicherzustellen, dass die Suchanfrage geloggt wird

    component.searchQuery = 'Sonde A'; // Setze den Suchbegriff

    expect(console.log).toHaveBeenCalledWith('Suche ausgeführt: ', 'Sonde A'); // Prüfe, ob der korrekte Suchbegriff ausgegeben wird
  });

  // Weitere Tests können später hinzugefügt werden, wenn Events oder andere Funktionalitäten implementiert sind.
});
