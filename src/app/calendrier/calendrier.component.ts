import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { EventService } from '../services/event.service';
import { CalendarOptions } from '@fullcalendar/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';




@Component({
  standalone:true,
  imports: [FullCalendarModule,CommonModule,RouterLink],
  selector: 'app-calendrier',
  templateUrl: './calendrier.component.html',
  styleUrls: ['./calendrier.component.css']
})
export class CalendrierComponent implements OnInit {
  listEvents:any=[];
  formattedEvents:any=[];

  
  ngOnInit(): void {
    this.getListEvent();
  }

  constructor(private EventService:EventService, private router:Router,private cdr: ChangeDetectorRef){}
  @ViewChild('notificationText', { static: true }) notificationTextElement!: ElementRef;
  notificationVisible: boolean = false;   
  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin],
    initialView: 'dayGridMonth',
    events: [
        /*
       {
    title: 'Événement 1',
    start: '2024-02-01',
    id: '1'
  },
  {
    title: 'Événement 2',
    start: '2024-02-15',
    id: '2'
  }*/
      
    ],
    eventContent: (arg, createElement) => {
      const container = document.createElement('div');
      const event = arg.event;
    
      container.classList.add('container', 'p-1', 'my-3', 'border');
    
      const eventTitle = document.createElement('p');
      const eventStartDate = event.start ?? new Date();
      const eventTimeString = eventStartDate.toLocaleTimeString();
    
      eventTitle.textContent = `${event.title} - ${eventTimeString}`;
    
      if (event.title.indexOf("Terminé") === -1) {
        const button = document.createElement('button');
        button.textContent = 'Terminé';
        button.classList.add('btn', 'btn-success');
    
        button.style.padding = '5px 10px';
        button.style.fontSize = '12px';
        button.style.height = 'auto';
        button.style.lineHeight = '1';
    
        button.addEventListener('click', () => {
          this.markEventAsDone(Number(event.id), event.extendedProps);
        });
        
        
      
        
        container.appendChild(eventTitle);
        container.appendChild(button);
      } else {
        container.appendChild(eventTitle);
      }
    
      if (event.title.indexOf("En cours") !== -1) {
        container.style.backgroundColor = '#fffacd';
      } else if (event.title.indexOf("Terminé") !== -1) {
        container.style.backgroundColor = '#d3ffd3';
      }
    
      return { domNodes: [container] };
    },
    
    
  };
  

  getListEvent() {
    this.EventService.listEvent().subscribe((res) => {
      console.log(res);
      this.listEvents = res;
      this.formattedEvents = this.listEvents.map((event: { id: number; dateEvent: string | number | Date; descriptionEvent: string; statutEvent: string; }, index: number) => ({
        id: event.id, // Utiliser l'ID de l'événement existant
        title: event.descriptionEvent + ' - ' + event.statutEvent,
        start: new Date(event.dateEvent).toISOString(),
        description: event.descriptionEvent
      }));
  
      // Ensure events array is initialized
      if (!Array.isArray(this.calendarOptions.events)) {
        this.calendarOptions.events = [];
      }
  
      // Add formatted events to the calendarOptions.events
      this.calendarOptions.events = [...this.calendarOptions.events, ...this.formattedEvents];
    });
  }
  

  
  

  markEventAsDone(eventId: number, eventProps: any) {
    console.log(`Marquer l'événement avec l'ID ${eventId} comme terminé.`);
  
    const updatedEventProps = { ...eventProps }; // Cloner l'objet eventProps
  
    if (eventId !== undefined) {
      updatedEventProps.statutEvent = 'Terminé'; // Ajouter la propriété statutEvent au nouvel objet cloné
  
      this.EventService.updateEventStatus(eventId, updatedEventProps).subscribe((res) => {
        console.log('Statut de l\'événement mis à jour avec succès : ', res);
        // Mettre à jour les événements dans le calendrier si nécessaire
        // ...
      }, (error) => {
        console.error('Erreur lors de la mise à jour du statut de l\'événement : ', error);
        // Rétablir le statut de l'événement en cas d'erreur
        // ...
      });
    } else {
      console.error('ID de l\'événement non défini.');
    }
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



