import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../authentication/auth.service';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router, private authservice: AuthService) {}
 

  canActivate(): Observable<boolean | UrlTree> {
      return this.authservice.getLoginStatus().pipe(
        map(() => true),
        catchError(() => of(this.router.createUrlTree(['/auth'])))
      );
    }
}


//request senden um zu überprüfen ob man eingeloggt ist -> Post