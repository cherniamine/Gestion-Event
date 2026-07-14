import { Component, OnInit } from '@angular/core';
import { ConnexionService } from '../services/connexion.service';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,RouterLink,NgClass],
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.css'
})
export class ConnexionComponent implements OnInit{

error:Boolean = false;
showPwd:Boolean = false;

constructor(private connexionService:ConnexionService,
           private router:Router){}
  ngOnInit(): void {
    localStorage.removeItem("clientId");
  }

getConnexion(form:NgForm){
 this.connexionService.login(form.value).subscribe({
  next: (res: any) => {
    localStorage.setItem("clientId", res.id);
    this.router.navigate(['/calendrier-j']);
  },
  error: (err) => {
    this.error=true
  },
});
}
}
