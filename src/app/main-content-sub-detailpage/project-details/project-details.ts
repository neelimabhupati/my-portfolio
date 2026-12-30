import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RoundSticker } from '../../shared/components/round-sticker/round-sticker';
import { Header } from '../../shared/components/header/header';
import { Footer } from '../../shared/components/footer/footer';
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
  imports: [RouterLink, RoundSticker, Header, Footer, TranslatePipe],
  selector: 'app-project-details',
  styleUrl: './project-details.scss',
  templateUrl: './project-details.html',
})
/**
 * Displays details for the currently selected project.
 */
export class ProjectDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly pageTitle = inject(Title);
  private readonly params = toSignal(this.route.paramMap);
  private readonly projectIndex = computed(() =>
    projects.findIndex((item) => item.id === this.params()?.get('id')),
  );

  protected readonly project = computed<Project | undefined>(() => projects[this.projectIndex()]);
  protected readonly nextProject = computed(
    () => projects[(this.projectIndex() + 1) % projects.length],
  );

  constructor() {
    effect(() => {
      const name = this.project()?.title ?? 'Project not found';
      this.pageTitle.setTitle(`${name} | Neelima Bhupati`);
    });
  }
}

const projects: Project[] = [
  {
    id: 'join',
    title: 'Join',
    description: 'projectDetails.projects.join.description',
    implementationDetails: 'projectDetails.projects.join.implementationDetails',
    duration: 'projectDetails.projects.join.duration',
    technologies: ['HTML', 'CSS', 'TypeScript', 'Angular', 'Supabase', 'Material Design', 'Scrum'],
    image: '/images/optimized/project_join.webp',
    liveUrl: 'https://join-3327.developerakademie.net',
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