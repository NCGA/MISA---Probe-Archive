import { Routes } from '@angular/router';
import { MisaProductDetailComponent } from './misa-productdetail/misa-productdetail.component';
import { MisaProductTableComponent } from './misa-producttable/misa-producttable.component';
import { ViewCSComponent } from './view-cs/view-cs.component';
import { MisaTestsystemDetailComponent } from './misa-testsystem-detail/misa-testsystem-detail.component';
import { MisaTestsystemComponent } from './misa-testsystem/misa-testsystem.component';
import { MisaTestsystemOverviewComponent } from './misa-testsystem-overview/misa-testsystem-overview.component';
import { MisaAuthComponent } from './misa-auth/misa-auth.component';
import { AuthGuard } from './services/auth-guard/auth.guard';

export const routes: Routes = [

  { path: 'auth', component: MisaAuthComponent },

  { path: '',redirectTo: 'misa-view-cs', pathMatch: 'full'}, /**Definition der Startseite*/
 
  { path: 'misa-view-cs', 
    component: ViewCSComponent, /** Rout für CS-Viewing */
    canActivate: [AuthGuard],
    children: [
      { path: '', component: MisaProductTableComponent, data:{mode: 'viewer'}}, //Modus viewer um dementsprechend die Methoden aufzurufen (in producttable definiert)
      { path: 'misa-productdetail', component: MisaProductDetailComponent },
      { path: 'misa-producttable', component: MisaProductTableComponent, data:{mode: 'viewer'} }
  ]},
  
  {
    path: 'misa-testsystem',
    component: MisaTestsystemComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: MisaTestsystemOverviewComponent, data:{mode: 'testsystem'} },
      { path: ':id', component: MisaTestsystemDetailComponent, outlet: 'detail', data:{mode: 'testsystem'} } // für rechts
    ]
  }
];

