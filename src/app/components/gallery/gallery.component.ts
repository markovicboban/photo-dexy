import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';

interface GalleryImage {
  url: string;
  thumb: string;
  alt: string;
  category: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  activeFilter = signal('sve');
  lightboxImage = signal<GalleryImage | null>(null);

  filters = ['sve', 'venčanje', 'portret', 'događaj'];

  images: GalleryImage[] = [
    { url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=70', alt: 'Portret para na venčanju', category: 'venčanje' },
    { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=70', alt: 'Ceremonija venčanja', category: 'venčanje' },
    { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&q=70', alt: 'Portret mladenke', category: 'portret' },
    { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=70', alt: 'Ples na venčanju', category: 'venčanje' },
    { url: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400&q=70', alt: 'Fotograf na poslu', category: 'portret' },
    { url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=70', alt: 'Portret u prirodi', category: 'portret' },
    { url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=70', alt: 'Burme', category: 'venčanje' },
    { url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=400&q=70', alt: 'Proslava događaja', category: 'događaj' },
    { url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=400&q=70', alt: 'Portret para', category: 'portret' },
    { url: 'https://images.unsplash.com/photo-1519657100379-bb9c64ee5946?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1519657100379-bb9c64ee5946?w=400&q=70', alt: 'Gala događaj', category: 'događaj' },
    { url: 'https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&q=70', alt: 'Venčani buket', category: 'venčanje' },
    { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', thumb: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=70', alt: 'Muški portret', category: 'portret' }
  ];

  get filteredImages(): GalleryImage[] {
    const f = this.activeFilter();
    return f === 'sve' ? this.images : this.images.filter(img => img.category === f);
  }

  setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }

  openLightbox(img: GalleryImage): void {
    this.lightboxImage.set(img);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxImage.set(null);
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeLightbox();
  }
}
