import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { FooterComponent } from './footer/footer.component';


@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    imports: [RouterOutlet, FooterComponent]
})
export class AppComponent implements OnInit{
  title = 'gestion-event';

  constructor(private router:Router){}

  ngOnInit(): void {
    const clientId = localStorage.getItem("clientId");
    console.log(clientId)
    if(!clientId){
      this.router.navigateByUrl("connexion");
    }
  }
  



}
