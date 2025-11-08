import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8070/api'; // your API Gateway base URL

  constructor(private http: HttpClient) {}

  getHomeData(): Observable<any> {
    return this.http.get(`${this.baseUrl}/hello-world/hello`,{responseType: 'text' });
  }

  getCartData(): Observable<any> {
    return this.http.get(`${this.baseUrl}/hello-world/hello`,{responseType: 'text' });
  }
}
