import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ConnexionComponent } from './connexion/connexion.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from './navbar/navbar.component';
import { ListeLogementComponent } from './liste-logement/liste-logement.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AfficherLogementComponent } from './afficher-logement/afficher-logement.component';
import { InvestisseurComponent } from './investisseur/investisseur.component';
import { FooterComponent } from './footer/footer.component';
import { ContactComponent } from './contact/contact.component';
import { InvestStatsComponent } from './invest-stats/invest-stats.component';

@NgModule({
  declarations: [
    AppComponent,
    ConnexionComponent,
    NavbarComponent,
    ListeLogementComponent,
    DashboardComponent,
    AfficherLogementComponent,
    InvestisseurComponent,
    FooterComponent,
    ContactComponent,
    InvestStatsComponent
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
