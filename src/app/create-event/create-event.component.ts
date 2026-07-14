import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { EventService } from '../services/event.service';
import { CommonModule, Location } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ShellComponent } from '../shell/shell.component';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule,RouterLink,ShellComponent],
  templateUrl: './create-event.component.html',
  styleUrl: './create-event.component.css'
})
export class CreateEventComponent {
  optionFields: string[] = [];

  @ViewChild('notificationText', { static: true }) notificationTextElement!: ElementRef;
  notificationVisible: boolean = false; 
  constructor(private eventServicen:EventService,private location:Location, private router:Router, private cdr: ChangeDetectorRef){}
  eventDetails : any;
  addEvent(eventForm:NgForm){
    this.eventServicen.createEvent(eventForm.value).subscribe((res:any)=>{
      
      this.sendNotification(eventForm.value);
          })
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



updateNotificationIndices() {
    // Mettre à jour les indices des notifications
    for (let i = 0; i < this.notifications.length; i++) {
        this.notifications[i] = `${i + 1}: ${this.notifications[i]}`;
    }

}



  addOptionField() {
    const container = document.getElementById('optionFieldsContainer');
    if (container) {
      const newInput = document.createElement('input');
      newInput.type = 'text';
      newInput.className = 'form-control';
      newInput.required = true;
      container.appendChild(newInput);
    }
  }
  showOptionField: boolean = false; // Indicateur pour afficher ou masquer le champ d'option

  // Fonction pour afficher ou masquer le champ d'option
  toggleOptionField() {
    this.showOptionField = !this.showOptionField;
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

}
