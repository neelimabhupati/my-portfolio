import { Component, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SOCIAL_LINKS } from '../../data/social-links/social-links';
import { Languages } from '../languages/languages';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  imports: [Languages, RouterLink, TranslatePipe],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
  host: {
    '[class.scrolled]': 'isScrolled()',
    '[class.hidden]': 'isHidden()',
    '(window:scroll)': 'handleScroll()',
  },
})
/**
 * Provides the header component and its mobile menu state.
 */
export class Header {
  readonly menuOpen = signal(false);
  readonly socialLinks = SOCIAL_LINKS;
  protected readonly isScrolled = signal(false);
  protected readonly isHidden = signal(false);
  private lastScrollY = 0;

  /**
   * Toggles the mobile navigation menu open or closed.
   *
   * @returns Nothing.
   */
  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  /**
   * Closes the mobile navigation menu.
   *
   * @returns Nothing.
   */
  closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected handleScroll(): void {
    const scrollY = window.scrollY;
    const isScrollingDown = scrollY > this.lastScrollY;
    this.isScrolled.set(scrollY > 10);
    this.isHidden.set(isScrollingDown && scrollY > 100 && !this.menuOpen());
    this.lastScrollY = scrollY;
  }
}
