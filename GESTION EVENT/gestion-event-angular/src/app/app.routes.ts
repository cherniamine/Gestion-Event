import { Routes } from '@angular/router';
import { ConnexionComponent } from './connexion/connexion.component';
import { AccueilComponent } from './accueil/accueil.component';
import { InscriptionComponent } from './inscription/inscription.component';
import { ProfileComponent } from './profile/profile.component';
import { CreateEventComponent } from './create-event/create-event.component';
import { ListEventsComponent } from './list-events/list-events.component';
import { CalendrierComponent } from './calendrier/calendrier.component';
import { JourComponent } from './jour/jour.component';
import { ModifEventComponent } from './modif-event/modif-event.component';
import { AlerteComponent } from './alerte/alerte.component';
export const routes: Routes = [
    {path:"",redirectTo:"connexion",pathMatch:'full'},
    {path:"connexion",component:ConnexionComponent},
    {path:"accueil",component:AccueilComponent},
    {path:"inscription",component:InscriptionComponent},
    {path:"profile",component:ProfileComponent},
    {path:"create-event",component:CreateEventComponent},
    {path:"list-events",component:ListEventsComponent},
    {path:"calendrier-m",component:CalendrierComponent},
    {path:"calendrier-j",component:JourComponent},
    {path:"modifEvent/:id",component:ModifEventComponent},
    {path:"alerte",component:AlerteComponent}
];
