import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'MIDES_URL'; // URL anpassen

  constructor(private http: HttpClient) {}

  register(username: string, password: string, repassword: string): Observable<any> {
    return this.http.post<{ username: string, password: string, repassword: string }>(`${this.apiUrl}/register`, { username, password, repassword }, {withCredentials:true}).pipe(
      tap(response => {
      })
    );
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<{ username: string, password: string }>(`${this.apiUrl}/login`, { username, password }, {withCredentials:true}).pipe(
      tap(response => {
      })
    );
  }

  getLoginStatus(): Observable<any> {
    return this.http.post<{status: string}>(`${this.apiUrl}/login/status`, {}, {withCredentials:true}).pipe(
      tap(response => {
        console.log('Login-Status:', response.status); // Debug
      })
    );
}
}
//post requests an 
