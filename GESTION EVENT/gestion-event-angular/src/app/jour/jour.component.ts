import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { EventService } from '../services/event.service';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DateSelectArg } from '@fullcalendar/core';
import { EventInput } from '@fullcalendar/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ShellComponent } from '../shell/shell.component';


@Component({
  selector: 'app-jour',
  standalone: true,
  imports: [CommonModule,RouterLink,ShellComponent],
  templateUrl: './jour.component.html',
  styleUrl: './jour.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class JourComponent implements OnInit {
  listEvents: any = [];
  formattedEvents: any = [];
  todayEvents: any = [];
  noEventsMessage: string = '';
contentClass: string|string[]|Set<string>|{ [klass: string]: any; }|null|undefined;
@ViewChild('notificationText', { static: true }) notificationTextElement!: ElementRef;
notificationVisible: boolean = false; 
  ngOnInit(): void {
    this.getListEvent();
  }

  constructor(private eventService: EventService,private router: Router, private cdr: ChangeDetectorRef) {}

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin],
    initialView: 'dayGridMonth',
    events: []
  };

  getListEvent() {
    this.eventService.listEvent().subscribe((res) => {
        console.log(res);
        this.listEvents = res;
        this.formattedEvents = this.listEvents.map((event: { dateEvent: string | number | Date; descriptionEvent: string; statutEvent: string; }) => {
            const date = new Date(event.dateEvent);
            const timeString = date.toLocaleTimeString('en-US', { hour12: false }); // Récupérer l'heure et les minutes au format HH:MM:SS
            const dateString = date.toISOString().split('T')[0]; // Récupérer la date au format YYYY-MM-DD
            return {
                title: event.descriptionEvent,
                start: `${timeString} ${dateString}`, // Concaténer l'heure et la date dans le format souhaité
                description: event.statutEvent
            };
        });

        // Filtrer les événements d'aujourd'hui
        const today = new Date().toISOString().split('T')[0];
        this.todayEvents = this.formattedEvents.filter((event: { start: string }) => event.start.endsWith(today)); // Utiliser endsWith() pour comparer les dates

        if (this.todayEvents.length > 0) {
            // Gérer les événements aujourd'hui
        } else {
            this.noEventsMessage = "Il n'y a pas d'événements à faire aujourd'hui.";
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
