import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription } from 'rxjs';
import { NotificationService } from '../services/notification.service';

export interface Breadcrumb {
  label: string;
  link?: string;
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css'
})
export class ShellComponent implements OnInit, OnDestroy {
  @Input() pageTitle: string = '';
  @Input() breadcrumbs: Breadcrumb[] = [];

  isSidebarHidden = false;
  notifications: string[] = [];
  private sub?: Subscription;

  constructor(private router: Router, private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.sub = this.notificationService.notifications$.subscribe(n => this.notifications = n);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  toggleSidebar() {
    this.isSidebarHidden = !this.isSidebarHidden;
  }

  redirectToConnexion() {
    localStorage.removeItem('clientId');
    this.router.navigateByUrl('connexion');
  }
}
