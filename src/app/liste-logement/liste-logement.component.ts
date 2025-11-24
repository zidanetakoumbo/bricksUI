import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
   selector: 'app-liste-logement',
  templateUrl: './liste-logement.component.html',
  styleUrls: ['./liste-logement.component.scss']
})
export class ListeLogementComponent{

  @ViewChild('scrollContainer', { static: false })
  scrollContainer!: ElementRef;

  // Exemple de données. Tu peux remplacer par un *ngFor depuis un service.
  cards = [
    { title: "Card 1", text: "Description 1", image: "https://picsum.photos/300/200" },
    { title: "Card 2", text: "Description 2", image: "https://picsum.photos/301/200" },
    { title: "Card 3", text: "Description 3", image: "https://picsum.photos/302/200" },
    { title: "Card 4", text: "Description 4", image: "https://picsum.photos/303/200" },
    { title: "Card 5", text: "Description 5", image: "https://picsum.photos/304/200" }
  ];

  scroll(direction: number) {
    const container = this.scrollContainer.nativeElement;
    const scrollAmount = 300; // largeur d’une card

    container.scrollLeft += direction * scrollAmount;
  }
}





