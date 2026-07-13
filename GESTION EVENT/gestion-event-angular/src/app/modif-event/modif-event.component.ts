import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { EventService } from '../services/event.service';
import { CommonModule, Location } from '@angular/common';
import { ShellComponent } from '../shell/shell.component';

@Component({
  selector: 'app-modif-event',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,RouterLink,CommonModule,ShellComponent],
  templateUrl: './modif-event.component.html',
  styleUrl: './modif-event.component.css'
})
export class ModifEventComponent implements OnInit{
  eventId:any;
  event:any;
  @ViewChild('notificationText', { static: true }) notificationTextElement!: ElementRef;
  notificationVisible: boolean = false; 
  constructor(private route:ActivatedRoute,private eventService:EventService,private location :Location, private router:Router, private cdr: ChangeDetectorRef){}

  ngOnInit(){
  this.route.paramMap.subscribe((params: ParamMap) => {
    this.eventId = Number(params.get('id'));
})
this.getEventById();
}

editEvent(eventForm:NgForm){
  
  this.eventService.updateEvent(this.eventId,eventForm.value).subscribe((res)=>{
    this.location.back();
    this.sendNotification(eventForm.value);
  })
}

getEventById(){
this.eventService.getEventById(this.eventId).subscribe((res)=>{this.event = res;console.log(this.event)})
}

redirectToConnexion() {
  localStorage.removeItem("clientId");
  this.router.navigateByUrl("connexion");
}
isSidebarHidden: boolean = false;
toggleSidebar() {
  this.isSidebarHidden = !this.isSidebarHidden;
}
cancel() {
  this.location.back();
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
