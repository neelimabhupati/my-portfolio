import { Component, effect, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Language, LANGUAGES, saveLanguage } from '../../data/language';

@Component({
  imports: [],
  selector: 'app-languages',
  styleUrl: './languages.scss',
  templateUrl: './languages.html',
})
/**
 * Provides controls for switching the active application language.
 */
export class Languages {
  private readonly translate = inject(TranslateService);
  protected readonly languages = LANGUAGES;
  protected readonly currentLang = this.translate.currentLang;

  constructor() {
    effect(() => {
      document.documentElement.lang = this.currentLang() ?? 'en';
    });
  }

  /**
   * Switches the translation service to the selected language.
   *
   * @param lang - Language code to activate.
   * @returns Nothing.
   */
  protected switchLanguage(lang: Language): void {
    this.translate.use(lang);
    saveLanguage(lang);
  }
}
