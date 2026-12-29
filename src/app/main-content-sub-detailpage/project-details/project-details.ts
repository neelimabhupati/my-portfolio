import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RoundSticker } from '../../shared/components/round-sticker/round-sticker';
import { Header } from '../../shared/components/header/header';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Represents a project shown on the project details page.
 */
interface Project {
  id: string;
  title: string;
  description: string;
  implementationDetails: string;
  duration: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
}

@Component({
  imports: [RouterLink, RoundSticker, Header, TranslatePipe],
  selector: 'app-project-details',
  styleUrl: './project-details.scss',
  templateUrl: './project-details.html',
})
/**
 * Displays details for the currently selected project.
 */
export class ProjectDetails {
  private readonly route = inject(ActivatedRoute);

  /**
   * Gets the project identifier from the route parameters.
   *
   * @returns The route project identifier or an empty string.
   */
  get projectId(): string {
    return this.route.snapshot.paramMap.get('id') ?? '';
  }

  /**
   * Gets the project matching the current route identifier.
   *
   * @returns The matching project or undefined when no match exists.
   */
  get project(): Project | undefined {
    return projects.find(item => item.id === this.projectId);
  }

  /**
   * Gets the project that follows the current project.
   *
   * @returns The next project or undefined when the current project is unknown.
   */
  get nextProject(): Project | undefined {
    const index = projects.findIndex(item => item.id === this.projectId);

    if (index === -1) {
      return undefined;
    }

    const nextIndex = (index + 1) % projects.length;
    return projects[nextIndex];
  }
}

const projects: Project[] = [
  {
    id: 'join',
    title: 'Join',
    description: 'projectDetails.projects.join.description',
    implementationDetails: 'projectDetails.projects.join.implementationDetails',
    duration: 'projectDetails.projects.join.duration',
    technologies: ['HTML', 'CSS', 'TypeScript', 'Angular', 'Firebase', 'Material Design', 'Scrum'],
    image: '/images/optimized/project_join.webp',
    liveUrl: 'https://neelimabhupati.github.io/join',
    githubUrl: 'https://github.com/neelimabhupati/join',
  },

  {
    id: 'sharkie',
    title: 'Sharkie',
    description: 'projectDetails.projects.sharkie.description',
    implementationDetails: 'projectDetails.projects.sharkie.implementationDetails',
    duration: 'projectDetails.projects.sharkie.duration',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/optimized/project_sharkie.webp',
    liveUrl: 'https://neelimaranibhupati.developerakademie.net/Sharkie_Game/',
    githubUrl: 'https://github.com/neelimabhupati/Sharkie_Game',
  },

  // Add sharkie and pokodex records here too.
  {
    id: 'pokodex',
    title: 'Pokédex',
    description: 'projectDetails.projects.pokodex.description',
    implementationDetails: 'projectDetails.projects.pokodex.implementationDetails',
    duration: 'projectDetails.projects.pokodex.duration',
    technologies: ['HTML', 'CSS', 'JavaScript', 'RestAPI'],
    image: '/images/optimized/project_pokedex.webp',
    liveUrl: 'https://neelimaranibhupati.developerakademie.net/Pokedex/',
    githubUrl: 'https://github.com/neelimabhupati/Pokedex',
  },
];