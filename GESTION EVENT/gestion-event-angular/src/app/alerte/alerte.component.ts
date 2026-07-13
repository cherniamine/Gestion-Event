import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { AlertService } from '../services/alert.service';
import { Location } from '@angular/common';
import { ShellComponent } from '../shell/shell.component';


@Component({
  selector: 'app-alerte',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,ShellComponent],
  templateUrl: './alerte.component.html',
  styleUrl: './alerte.component.css'
})
export class AlerteComponent {
createALERTE(_t15: NgForm) {
throw new Error('Method not implemented.');
}


  constructor(private alertServicen:AlertService,private location:Location) { }

  onSaveAlerte(): void {
    const typeAlerte = (document.getElementById('typeAlerte') as HTMLSelectElement).value;
    const frequence = (document.getElementById('frequence') as HTMLSelectElement).value;
    const modeNotification = (document.getElementById('modeNotification') as HTMLSelectElement).value;

    if (modeNotification === 'visuelle') {
      this.showVisuelleAlert(typeAlerte, frequence);
    } else if (modeNotification === 'email') {
      this.sendEmailAlert(typeAlerte, frequence);
    }
  }

  addAlerte(form:NgForm){
    this.alertServicen.createALERTE(form.value).subscribe((res:any)=>{
      this.location.back();
    })
  }

  showVisuelleAlert(typeAlerte: string, descriptionAlerte: string): void {
    // Sélectionnez le conteneur de toasts
    const toastContainer = document.getElementById('toast-container');

    // Vérifiez si le conteneur de toasts existe
    if (toastContainer) {
        // Créez un élément de toast
        const toast = document.createElement('div');
        toast.classList.add('toast');
        toast.classList.add('show');
        toast.classList.add('bg-primary'); // Ajoutez des classes Bootstrap pour personnaliser l'apparence du toast
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'assertive');
        toast.setAttribute('aria-atomic', 'true');

        // Remplissez le contenu du toast avec les informations spécifiées
        toast.innerHTML = `
            <div class="toast-header">
                <strong class="mr-auto">${typeAlerte}</strong>
                <small>${descriptionAlerte}</small>
                <button type="button" class="ml-2 mb-1 close" data-dismiss="toast" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="toast-body">
                Alerte visuelle pour ${typeAlerte} avec une description:  ${descriptionAlerte}
            </div>
        `;

        // Ajoutez le toast au conteneur de toasts
        toastContainer.appendChild(toast);

        // Supprimez le toast après un certain délai
        setTimeout(() => {
            toast.remove();
            
        }, 3000); // Durée d'affichage du toast en millisecondes
    } else {
        console.error("Le conteneur de toasts n'existe pas.");
    }
}



  sendEmailAlert(typeAlerte: string, frequence: string): void {
    const alertData = {
      typeAlerte: typeAlerte,
      freqAlerte: frequence,
      mode: 'Email'
    };

    this.alertServicen.sendEmailAlert(alertData).subscribe(
      (res: any) => {
        console.log('E-mail envoyé avec succès');
      /*  this._snackBar.open('Alerte envoyée par e-mail avec succès', 'Fermer', {
          duration: 3000
        });*/
        this.location.back();
      },
      (error: any) => {
        console.error('Erreur lors de l\'envoi de l\'alerte par e-mail', error);
       /* this._snackBar.open('Erreur lors de l\'envoi de l\'alerte par e-mail', 'Fermer', {
          duration: 3000
        });*/
      }
    );
  }

}