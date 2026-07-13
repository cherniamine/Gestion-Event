import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  apiUrl = "http://localhost:8080/evenements"
  constructor(private http:HttpClient) { }

  createEvent(event:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/creer`,event)
  }
  listEvent():Observable<any>{
    return this.http.get(`${this.apiUrl}/liste`)
  }
  supprimerEvent(eventId: number): Observable<any> {
    const url = `${this.apiUrl}/${eventId}`;
    return this.http.delete<any>(url);
  }
  getEventById(eventId: number): Observable<any> {
    const url = `${this.apiUrl}/${eventId}/details`;
    return this.http.get<any>(url);
  }
  updateEvent(eventId: number,evenet:any): Observable<any> {
    const url = `${this.apiUrl}/${eventId}`;
    return this.http.put<any>(url,evenet);
  }
  updateEventStatus(eventId: number, eventData: any): Observable<any> {
    const updateUrl = `${this.apiUrl}/${eventId}/terminer`; 
    return this.http.put<any>(updateUrl, eventData); 
  }

}
