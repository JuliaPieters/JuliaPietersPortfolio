import { Component } from '@angular/core';
import { RevealDirective } from '../../reveal.directive';

@Component({
  selector: 'app-about-page',
  imports: [RevealDirective],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss'
})
export class AboutPageComponent {
  timeline = [
    { year: '2023', title: 'Eerste projecten', text: 'Een administratieplatform voor Scholengroep de Pontes en mijn eigen game Kees Closed.' },
    { year: '2024', title: 'Data & apps', text: 'Storingen voorspellen voor Rijkswaterstaat en de webapp AnxietyAlly.' },
    { year: '2025', title: 'Minor & Nedbase', text: 'Minor Interface & UX Design in Rotterdam, daarna de OTS-website en de EK Zeilen microsite.' },
    { year: '2026', title: 'Afgestudeerd 🎓', text: 'Afgestudeerd op herbruikbare UI-componenten en design systems, en nu web developer bij Nedbase.' },
  ];
}
