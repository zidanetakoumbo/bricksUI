import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConnexionComponent } from './connexion/connexion.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AfficherLogementComponent } from './afficher-logement/afficher-logement.component';

const routes: Routes = [
  { path : '', component : ConnexionComponent },
  { path : 'dashboard', component : DashboardComponent},
  { path : 'afficher', component : AfficherLogementComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
