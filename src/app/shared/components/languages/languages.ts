import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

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
  readonly translate = inject(TranslateService);
  /**
   * Switches the translation service to the selected language.
   *
   * @param lang - Language code to activate.
   * @returns Nothing.
   */
  switchLanguage(lang: 'en' | 'de') {
    this.translate.use(lang);
  }
}
