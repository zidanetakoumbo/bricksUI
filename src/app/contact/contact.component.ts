import { Component } from '@angular/core';

interface CardInfo {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {

  cards: CardInfo[] = [
    {
      icon: 'bi-chat-left-text',
      title: 'Que pensez-vous de Bricks ?',
      description: 'Votre avis nous est précieux.'
    },
    {
      icon: 'bi-whatsapp',
      title: 'Rejoignez-nous sur WhatsApp',
      description: 'Au plus près de la communauté'
    },
    {
      icon: 'bi-lightbulb',
      title: 'Une idée à partager ?',
      description: 'Toute idée est bonne à prendre'
    },
    {
      icon: 'bi-instagram',
      title: 'Suivez-nous sur Instagram',
      description: "Suivez l'aventure au quotidien"
    }
  ];


}
