import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  imports: [TranslatePipe],
  selector: 'app-aboutme',
  styleUrl: './aboutme.scss',
  templateUrl: './aboutme.html',
})

/**
 * Displays the About Me section.
 */
export class Aboutme {
  readonly eyebrow = 'about.eyebrow';
  readonly heading = 'about.heading';
  readonly ctaLabel = 'about.cta';

  readonly statusItems = [
    {
      label: 'about.basedIn',
      icon: '/icons/LocationIcon.png',
      image: '/images/optimized/about_yellow.webp',
      className: 'about-status about-status--location',
    },
    {
      label: 'about.relocate',
      icon: '/icons/Relocate.png',
      image: '/images/optimized/about_blue.webp',
      className: 'about-status about-status--relocate',
    },
    {
      label: 'about.remote',
      icon: '/icons/remotework.png',
      image: '/images/optimized/about_orange.webp',
      className: 'about-status about-status--remote',
    },
  ];

  readonly paragraphs = [
    'about.paragraph1', 'about.paragraph2'];

  protected contactMe(): void {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
}
