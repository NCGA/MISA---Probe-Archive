import { Injectable } from '@angular/core';
import { Observable, of, throwError, switchMap, BehaviorSubject } from 'rxjs';

export interface InhouseSystem {
  id: number;
  versionId: number;
  seriennummer: string;
  location: string;
  zustand: string;
}

export interface Version {
  id: number;
  version: string;
  hardware: string;
  software: string;
  bildgebung: string;
  doppler: string;
  artikelkurzbezeichnung: string;
  bezeichnung: string;
  compatibilityProductID: number[];
  inhouse: InhouseSystem[];
  connectors: string[];
}

export interface Testsystem {
  id: number;
  manufacturer: string;
  model: string;
  type: string;
  versionen: Version[];
}

@Injectable({
  providedIn: 'root'
})

export class TestsystemService {
  private nextSystemId = 1;
  private nextVersionId = 100;
  private nextInhouseId = 1000;
  private reloadSubject = new BehaviorSubject<void>(undefined);
  reload$ = this.reloadSubject.asObservable();

  // Hauptstruktur: Modelle mit Versionen

 private usSysteme: Testsystem[] = [
  {
    id: this.nextSystemId++,
    manufacturer: 'Philips',
    model: 'EPIQ 7',
    type: 'High-End-System',
    versionen: [
      {
        id: this.nextVersionId++,
        version: '1.0',
        hardware: 'A',
        software: 'QLAB 10.0',
        bildgebung: '3D/B-Modus',
        doppler: 'CW/PW',
        artikelkurzbezeichnung: 'EPIQ7-V1.0',
        bezeichnung: 'Reservegerät',
        compatibilityProductID: [1, 2],
        inhouse: [],
        connectors: ['Standard', 'Digital']
      },
      {
        id: this.nextVersionId++,
        version: '1.1',
        hardware: 'B',
        software: 'QLAB 10.5',
        bildgebung: 'B-Modus',
        doppler: 'PW',
        artikelkurzbezeichnung: 'EPIQ7-V1.1',
        bezeichnung: 'Standard-Kardioplattform',
        compatibilityProductID: [2, 3, 4],
        inhouse: [],
        connectors: ['Explora', 'Cartridge']
      }
    ]
  },
  {
    id: this.nextSystemId++,
    manufacturer: 'GE Healthcare',
    model: 'Vivid S60',
    type: 'Kardio-System',
    versionen: [
      {
        id: this.nextVersionId++,
        version: '2.2',
        hardware: 'C',
        software: 'EchoPAC 203',
        bildgebung: 'M-Modus',
        doppler: 'PW',
        artikelkurzbezeichnung: 'VIVID-S60-V2.2',
        bezeichnung: 'Kardiologie-Unit',
        compatibilityProductID: [5, 7],
        inhouse: [],
        connectors: ['Standard']
      }
    ]
  },
  {
    id: this.nextSystemId++,
    manufacturer: 'Samsung',
    model: 'WS80A',
    type: 'Reservegerät',
    versionen: [
      {
        id: this.nextVersionId++,
        version: '3.2',
        hardware: 'A',
        software: 'SonoView 4.0',
        bildgebung: 'B-Modus',
        doppler: 'PW/CW',
        artikelkurzbezeichnung: 'WS80A-V3.2',
        bezeichnung: 'Kardiologie-Unit',
        compatibilityProductID: [9, 10],
        inhouse: [],
        connectors: ['Cartridge', 'Digital']
      }
    ]
  }
];


  // Konkrete Inhouse-Systeme
  private inhouseSysteme = [
    {
      id: this.nextInhouseId++,
      versionId: 100, // gehört zu EPIQ 7 Version 1.0
      seriennummer: 'SN-PH-10001',
      location: 'Testraum 1',
      zustand: 'OK'
    },
    {
      id: this.nextInhouseId++,
      versionId: 101, // gehört zu EPIQ 7 Version 1.1
      seriennummer: 'SN-PH-10002',
      location: 'Lager 3',
      zustand: 'NOK'
    },
    {
      id: this.nextInhouseId++,
      versionId: 102, // GE Healthcare Vivid S60
      seriennummer: 'SN-GE-20001',
      location: 'Untersuchungsraum A',
      zustand: 'OK'
    },
    {
      id: this.nextInhouseId++,
      versionId: 103, // GE Healthcare Vivid S60
      seriennummer: 'SN-SA-36589',
      location: 'Lager',
      zustand: 'NOK'
    }
  ];

  constructor() {}

  // 🔍 Alle Modelle
  getAll(): any[] {
    return this.usSysteme;
  }

  // 🔍 Modell nach Name
  getByModel(model: string): any | null {
    return this.usSysteme.find(ts => ts.model === model) || null;
  }

  // 🔍 Modell nach ID
  getById(id: number): any | null {
    return this.usSysteme.find(ts => ts.id === id) || null;
  }

  // ➕ Neues Modell anlegen
  createTestsystem(data: { manufacturer: string; model: string; type?: string }): Observable<any> {
    const newSystem = {
      id: this.nextSystemId++,
      manufacturer: data.manufacturer,
      model: data.model,
      type: data.type || '',
      versionen: []
    };

    // Neues System hinzufügen
    this.usSysteme.push(newSystem);

    //Danach Neue Version anhängen
    const defaultVersionData = {
      version: '1.0',
      hardware: 'Default Hardware',
      software: 'Default Software',
      bildgebung: '',
      doppler: '',
      artikelkurzbezeichnung: `${newSystem.model}-V1.0`,
      bezeichnung: 'Erste Version',
      compatibilityProductID: [],
      inhouseSystems:  [{ seriennummer: '', location: '', zustand: '' }]
    };
    return this.addVersionToSystem(newSystem.id, defaultVersionData).pipe(
      switchMap(() => {
        const updatedSystem = this.getById(newSystem.id);
        this.reloadSubject.next();
        return of(updatedSystem);
      })
    );
  }

  // ➕ Neue Version zu einem Modell hinzufügen
 addVersionToSystem(systemId: number, versionData: {
    version: string;
    hardware: string;
    software: string;
    bildgebung?: string;
    doppler?: string;
    artikelkurzbezeichnung?: string;
    bezeichnung?: string;
    compatibilityProductID?: number[];
    inhouseSystems?: { seriennummer: string; location: string; zustand: string }[];
  }): Observable<any> {
    const system = this.usSysteme.find(s => s.id === systemId);
    if (!system) return throwError(() => new Error('System nicht gefunden'));

    const newVersion: Version = {
      id: this.nextVersionId++,
      version: versionData.version ||'',
      hardware: versionData.hardware ||'',
      software: versionData.software ||'',
      bildgebung: versionData.bildgebung || '',
      doppler: versionData.doppler || '',
      artikelkurzbezeichnung: versionData.artikelkurzbezeichnung || '',
      bezeichnung: versionData.bezeichnung || '',
      compatibilityProductID: versionData.compatibilityProductID || [],
      inhouse: [],
      connectors: []
    };

    system.versionen.push(newVersion);

    // ✅ Inhouse-Systeme korrekt separat speichern
    if (versionData.inhouseSystems && versionData.inhouseSystems.length > 0) {
      versionData.inhouseSystems.forEach(inhouseData => {
        const newInhouse: InhouseSystem = {
          id: this.nextInhouseId++,
          versionId: newVersion.id,
          seriennummer: inhouseData.seriennummer,
          location: inhouseData.location,
          zustand: inhouseData.zustand
        };
        this.inhouseSysteme.push(newInhouse);
        newVersion.inhouse.push(newInhouse);
      });
    }
    return of(newVersion);
  }


  // 🔍 Inhouse-Systeme zu einer Version
  getInhouseByVersion(versionId: number): Observable<any[]> {
    return of(this.inhouseSysteme.filter(sys => sys.versionId === versionId));
  }

  // 🔍 Alle Systeme, bei denen mind. eine Version mit der Sonde kompatibel ist
  getTestsystemeSonde(sondenId: number): Observable<any[]> {
    const result = this.usSysteme.filter(system =>
      system.versionen.some(version =>
        version.compatibilityProductID.includes(Number(sondenId))
      )
    );
    return of(result);
  }

  // 🔍 Übersicht mit Kompatibilitätsstatus pro Modell
  getAllTestsystemeMitKompatibilitaet(sondenId: number): Observable<any[]> {
    const result = this.usSysteme.map(ts => {
      const versionenMitKompatibilität = ts.versionen.map(v => ({
        ...v,
        kompatibel: v.compatibilityProductID.includes(Number(sondenId))
      }));

      const kompatibel = versionenMitKompatibilität.some(v => v.kompatibel);

      return {
        id: ts.id,
        manufacturer: ts.manufacturer,
        model: ts.model,
        type: ts.type,
        kompatibel,
        versionen: versionenMitKompatibilität
      };
    });

    return of(result);
  }


  //Verknüpfung der Funktionen
  getTestsystemeMitEinheitenZurSonde(sondenId: number): Observable<any[]> {
    const result = this.usSysteme
      .filter(system =>
        system.versionen.some(version =>
          version.compatibilityProductID.includes(Number(sondenId))
        )
      )
      .map(system => {
        const kompatibleVersionen = system.versionen
          .filter(version => version.compatibilityProductID.includes(Number(sondenId)))
          .map(version => {
            const einheiten = this.inhouseSysteme.filter(sys => sys.versionId === version.id);
            return { ...version, einheiten };
          });

        return {
          id: system.id,
          manufacturer: system.manufacturer,
          model: system.model,
          type: system.type,
          kompatibleVersionen
        };
      });

    return of(result);
  }

  getAllMitInhouse(): any[] {
    return this.usSysteme.map(ts => {
      // Für jede Version in diesem Testsystem passende inhouseDetails anhängen
      const versionenMitInhouse = ts.versionen.map(version => {
        const passendeInhouse = this.inhouseSysteme.filter(inh => inh.versionId === version.id);
        // Hänge hier die inhouseDetails als Array an die Version an
        return { ...version, inhouseDetails: passendeInhouse };
      });
      return { ...ts, versionen: versionenMitInhouse };
    });
  }





  // 🔗 Zuordnung von Sonden zu bestimmten System-IDs (noch Dummy)
  TestsystemToProduct(sondenId: number, testsystemIds: number[]): Observable<any> {
    console.log(`Sonde ${sondenId} kompatibel mit Systemen`, testsystemIds);
    return of({ success: true });
  }

  // Gibt das System mit allen Versionen und den jeweiligen Inhouse-Geräten zurück
  getTestsystemMitVersionenUndInhouse(systemId: number): Observable<any | null> {
    console.log('SystemId: ', systemId);
    const system = this.usSysteme.find(s => s.id === systemId);
    if (!system) return of(null);



    // Versionen mit den zugehörigen Inhouse-Systemen ergänzen
    const versionenMitInhouse = system.versionen.map(version => {
      console.log('VersionId: ', version.id);
      const einheiten = this.inhouseSysteme.filter(sys => sys.versionId === version.id);
      return { ...version, inhouse: einheiten };
    });

    return of({
      id: system.id,
      manufacturer: system.manufacturer,
      model: system.model,
      type: system.type,
      versionen: versionenMitInhouse
    });
  }
}


