import { Component } from '@angular/core';
import { ProjectDetailsButton } from '../../shared/components/project-details-button/project-details-button';;
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Represents a project displayed in the portfolio.
 */
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
}

@Component({
  imports: [ProjectDetailsButton, TranslatePipe],
  selector: 'app-my-projects',
  styleUrl: './my-projects.scss',
  templateUrl: './my-projects.html',
})
/**
 * Displays featured and secondary portfolio projects.
 */
export class MyProjects {

  readonly sectionCopy = {
    eyebrow: 'projects.eyebrow',
    heading: 'projects.heading',
    description: [
      'projects.intro1',
      'projects.intro2',
      'projects.intro3',
    ],
  };

  readonly featuredProject = {
    id: 'join',
    title: 'Join',
    description: 'projects.joinDescription',
    image: '/images/optimized/project_join.webp',
    sticker: '/images/optimized/featured_sticker.webp',
  };

  readonly projects: Project[] = [{
    id: 'sharkie',
    title: 'Sharkie',
    description: 'projects.sharkieDescription',
    image: '/images/optimized/project_sharkie.webp',
  },
  {
    id: 'pokodex',
    title: 'Pokédex',
    description: 'projects.pokedexDescription',
    image: '/images/optimized/project_pokedex.webp',
  }];
}
