import { Component } from '@angular/core';
import { Header } from '../../shared/components/header/header';
import { Hero } from '../hero/hero';
import { Aboutme } from '../aboutme/aboutme';
import { Skillset } from '../skillset/skillset';
import { MyProjects } from '../my-projects/my-projects';
import { ColleaguesThoughts } from '../colleagues-thoughts/colleagues-thoughts';
import { ContactMe } from '../contact-me/contact-me';
import { RoundSticker } from '../../shared/components/round-sticker/round-sticker';
import { Footer } from '../../shared/components/footer/footer';

@Component({
  imports: [Header, Hero, Aboutme, Skillset, MyProjects, ColleaguesThoughts, ContactMe, Footer ,RoundSticker ],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})

/**
 * Displays the complete home page layout.
 */
export class HomePage { }
