import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationsSubject: BehaviorSubject<string[]> = new BehaviorSubject<string[]>([]);
  public notifications$: Observable<string[]> = this.notificationsSubject.asObservable();

  constructor() {}

  // Méthode pour ajouter une nouvelle notification
  addNotification(notification: string): void {
    const currentNotifications = this.notificationsSubject.value;
    const updatedNotifications = [...currentNotifications, notification];
    this.notificationsSubject.next(updatedNotifications);
  }

  // Méthode pour effacer toutes les notifications
  clearNotifications(): void {
    this.notificationsSubject.next([]);
  }
}
