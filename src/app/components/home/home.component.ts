import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../hero/hero.component';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, HeroComponent, ScrollAnimateDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  services = [
    {
      icon: '&#9825;',
      title: 'Fotografija',
      desc: 'Profesionalna fotografija za sve prilike — venčanja, portreti, eventi i korporativni projekti, zabeleženi sa umetnošću i pažnjom.'
    },
    {
      icon: '&#9670;',
      title: 'Snimanje',
      desc: 'Video produkcija visokog kvaliteta — od intimnih ceremonija do velikih događaja, svaki kadar ispričan kao film.'
    },
    {
      icon: '&#9734;',
      title: 'Montaža',
      desc: 'Profesionalna postprodukcija i montaža video materijala — stilski doterani filmovi koji ostavljaju utisak zauvek.'
    }
  ];

  previewImages = [
    {
      url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80',
      alt: 'Par na venčanju'
    },
    {
      url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80',
      alt: 'Ceremonija venčanja'
    },
    {
      url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&q=80',
      alt: 'Portretna sesija'
    }
  ];
}
