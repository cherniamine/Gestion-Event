import { HttpClient } from '@angular/common/http';
import { Injectable, Optional } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConnexionService {

  apiUrl = "http://localhost:8080/utilisateurs"
  constructor(private http:HttpClient) { }

  login(user:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/connexion`,user)
  }
  inscription(user:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/inscription`,user)
  }
  
}
