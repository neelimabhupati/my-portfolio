import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { routes } from './app/app.routes';

export default [provideRouter(routes), provideTranslateService({ lang: 'en' })];
