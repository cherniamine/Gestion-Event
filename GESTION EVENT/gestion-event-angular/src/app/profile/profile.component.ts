import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { UtilisateurService } from '../services/utilisateur.service';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, Location } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ShellComponent } from '../shell/shell.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,CommonModule,RouterLink,ShellComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})

export class ProfileComponent {
[x: string]: any;
constructor(private UtilisateurService:UtilisateurService 
  ,private location : Location
  ,private router:Router
  , private cdr: ChangeDetectorRef){}
  @ViewChild('notificationText', { static: true }) notificationTextElement!: ElementRef;
  notificationVisible: boolean = false; 

miseAjourUtilisateur(form:NgForm){
  this.UtilisateurService.miseAjour(form.value).subscribe((res)=>{
    this.location.back();
  })
}
newPassword(form:NgForm){
  this.UtilisateurService.newPassword(form.value?.oldPass,form.value?.newPass).subscribe((res)=>{
    this.location.back();
  })
}

deleteUser(form:NgForm){
  this.UtilisateurService.delteUser().subscribe((res)=>{
    this.router.navigateByUrl("connexion");
  })
 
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
