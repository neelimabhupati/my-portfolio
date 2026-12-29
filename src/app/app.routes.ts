import { Routes } from '@angular/router';
import { HomePage } from './main-content-homepage/home-page/home-page';
import { ProjectDetails } from './main-content-sub-detailpage/project-details/project-details';
import { Legalnotice } from './legalnotice/legalnotice';

/**
 * Defines the application's page routes.
 */
export const routes: Routes = [
    { path: '', title: 'Neelima Bhupati | Fullstack Developer', component: HomePage },
    { path: 'legal-notice', title: 'Impressum / Legal Notice | Neelima Bhupati', component: Legalnotice },
    { path: 'projects/:id', component: ProjectDetails },
    { path: '**', redirectTo: '' },
];
