import { Component } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { ConnexionService } from '../services/connexion.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,RouterLink],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.css'
})
export class InscriptionComponent {

  constructor(private connexionService:ConnexionService,
    private router:Router){}

  inscription(form:NgForm){
    this.connexionService.inscription(form.value).subscribe((res:any)=>{
      this.router.navigateByUrl("connexion");
    })
  }
}
