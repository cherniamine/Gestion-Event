import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { AlertService } from '../services/alert.service';
import { Location } from '@angular/common';
import { Subscription } from 'rxjs';
import { NotificationService } from '../services/notification.service';
import { ShellComponent } from '../shell/shell.component';
@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink,ShellComponent],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.css'
})
export class AccueilComponent implements OnInit, OnDestroy {
  notifications: string[] = [];
  notificationsSubscription: Subscription | undefined;

  constructor(
    private router: Router,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    // Souscrire à l'observable pour obtenir les notifications
    this.notificationsSubscription = this.notificationService.notifications$.subscribe(
      notifications => {
        this.notifications = notifications;
      }
    );
  }

  ngOnDestroy(): void {
    // Libérer la souscription lorsque le composant est détruit pour éviter les fuites de mémoire
    if (this.notificationsSubscription) {
      this.notificationsSubscription.unsubscribe();
    }
  }

  // Méthode pour ajouter une notification
  addNotification(notification: string): void {
    this.notificationService.addNotification(notification);
  }

  // Méthode pour effacer toutes les notifications
  clearNotifications(): void {
    this.notificationService.clearNotifications();
  }

  // Méthode pour rediriger vers la page de connexion
  redirectToConnexion() {
    localStorage.removeItem("clientId");
    this.router.navigateByUrl("connexion");
  }
}