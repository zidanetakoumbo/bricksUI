import { Component } from '@angular/core';
import { Logement } from '../models/logement';

@Component({
  selector: 'app-afficher-logement',
  templateUrl: './afficher-logement.component.html',
  styleUrls: ['./afficher-logement.component.scss']
})
export class AfficherLogementComponent {
  
  logement: Logement = {
  id: 1,
  titre: 'Appartement T3 lumineux',
  adresse: '123 Rue Principale, Paris',
  horizon: 'Sud',
  description: 'Bel appartement proche des commerces',
  montantFinancer: 250000,
  montantDejaFinancer: 50000,
  rentaNetFixe: 6.5,
  photo: [237, 238, 239, 240]  // IDs pour picsum.photos
};

}
