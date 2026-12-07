import { Component, signal } from '@angular/core';
import { SOCIAL_LINKS } from '../../shared/data/social-links/social-links';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  imports: [TranslatePipe],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})

/**
 * Displays the hero section and greeting interaction.
 */
export class Hero {
  readonly greeting = 'Hello world';
  greetingExpanded = signal(false);
  private greetingTimeout: number | undefined;
  readonly titleLineOne = 'Fullstack';
  readonly titleLineTwo = 'Developer';
  readonly socialLinks = SOCIAL_LINKS;
  readonly titleLineOneLetters = this.titleLineOne.split('');
  readonly titleLineTwoLetters = this.titleLineTwo.split('');

  /**
   * Expands the greeting and schedules it to collapse.
   *
   * @returns Nothing.
   */
  expandGreeting(): void {
    this.greetingExpanded.set(true);

    if (this.greetingTimeout !== undefined) {
      window.clearTimeout(this.greetingTimeout);
    }

    this.greetingTimeout = window.setTimeout(() => {
      this.greetingExpanded.set(false);
    }, 2000);
  }

  /**
   * Scrolls smoothly to the contact section.
   *
   * @returns Nothing.
   */
  contactMe(): void {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  /**
   * Expands the greeting.
   *
   * @returns Nothing.
   */
  showGreeting(): void {
    this.greetingExpanded.set(true);
  }

  /**
   * Collapses the greeting.
   *
   * @returns Nothing.
   */
  hideGreeting(): void {
    this.greetingExpanded.set(false);
  }
}
