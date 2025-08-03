import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
  
@Injectable({
  providedIn: 'root'
})
export class PushService {
  private url = "MIDES_URL";

  constructor(private httpClient: HttpClient) { }
  
  getProductDetailsById(id: number): Observable<any> {
    const url = `MIDES_URL=${id}`; // ggf. anpassen
    return this.httpClient.get<any>(url, { withCredentials: true });
  }

  updateProduct(product: any): Observable<any> {
    let params = new URLSearchParams();
    params.set('ID', product.ID.toString());

    if (product.connector) {
      params.set('connector', product.connector);
    }
    if (product.type) {
      params.set('type', product.type);
    }
    if (product.testsystem) {
      params.set('testsystem', product.testsystem);
    }

    const url = `MIDES_URL${params.toString()}`;
    return this.httpClient.get(url, { withCredentials: true });
  }
}
