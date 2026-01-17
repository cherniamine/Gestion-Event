import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UtilisateurService {

  apiUrl = "http://localhost:8080/utilisateurs"
  constructor(private http:HttpClient) { }

  miseAjour(user:any):Observable<any>{
    const clientId = localStorage.getItem("clientId")
    return this.http.patch(`${this.apiUrl}/${clientId}`,user);
  }
  newPassword(oldPass:any,newPass:any):Observable<any>{
    const clientId = localStorage.getItem("clientId")
    return this.http.put(`${this.apiUrl}/${clientId}/${oldPass}/${newPass}`,null);
  }

  delteUser():Observable<any>{
    const clientId = localStorage.getItem("clientId");
     return this.http.delete(`${this.apiUrl}/${clientId}`);
  }


}
