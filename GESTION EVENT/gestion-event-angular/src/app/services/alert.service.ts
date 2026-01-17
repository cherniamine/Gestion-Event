import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  apiUrl = "http://localhost:8080/alertes"
  constructor(private http:HttpClient) { }


  createALERTE(alerte:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/alertes`,alerte)
  }

  getTodaysAlerts():Observable<any>{
    return this.http.get(`${this.apiUrl}/visualAlerts`)
  }

  sendEmailAlert(alertData: any) {
    return this.http.post(`${this.apiUrl}/mailAlerts`, alertData);
  }


}
