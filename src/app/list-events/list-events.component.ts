import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { EventService } from '../services/event.service';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { ShellComponent } from '../shell/shell.component';
@Component({
  selector: 'app-list-events',
  standalone: true,
  imports: [RouterLink,CommonModule,ConfirmationDialogComponent,ShellComponent],
  templateUrl: './list-events.component.html',
  styleUrl: './list-events.component.css'
})
export class ListEventsComponent implements OnInit{
  listEvents:any;
  @ViewChild('notificationText', { static: true }) notificationTextElement!: ElementRef;
  notificationVisible: boolean = false; 
constructor(private EventService:EventService, private router:Router, private cdr: ChangeDetectorRef,private dialog: MatDialog){}
  ngOnInit(): void {
    this.getListEvent()
  }

  getListEvent(){
    this.EventService.listEvent().subscribe((res)=>{
      console.log(res)
      this.listEvents = res;
    })
  }

  supprimerEvent(eventId: number) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: 'Êtes-vous sûr de vouloir supprimer cet événement ?',
      panelClass: 'dialog-container' // Appliquez la classe CSS pour centrer la boîte de dialogue
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.EventService.supprimerEvent(eventId).subscribe(() => {
          // Mettre à jour la liste des événements après la suppression
          this.listEvents = this.listEvents.filter((event: { id: number }) => event.id !== eventId);
        });
      }
    });
  }
  redirectToConnexion() {
    localStorage.removeItem("clientId");
    this.router.navigateByUrl("connexion");
  }
  isSidebarHidden: boolean = false;
  toggleSidebar() {
    this.isSidebarHidden = !this.isSidebarHidden;
  }
  notifications: any[] = [];
  sendNotification(eventDetails: any) {
    //let notificationContent = ` ${eventDetails.descriptionEvent}`;
    
    // Ajouter le contenu de la notification à la liste des notifications
    //this.notifications.push(notificationContent);
    this.notifications.push(` ${eventDetails.descriptionEvent}`);

    // Afficher la notification en définissant la variable de visibilité sur true
    this.notificationVisible = true;

    // Forcer la mise à jour de la vue
    this.cdr.detectChanges();

    // Afficher le contenu du tableau notifications après avoir ajouté la nouvelle notification
    console.log('Notifications après l\'ajout : ', this.notifications);

    // Envoyer la notification
    console.log('Notification envoyée : ', ` ${eventDetails.descriptionEvent}`);
}

}
