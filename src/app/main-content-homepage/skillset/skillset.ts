import { Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  imports: [TranslatePipe],
  selector: 'app-skillset',
  styleUrl: './skillset.scss',
  templateUrl: './skillset.html',
})
/**
 * Displays the skill set and peel-off sticker interaction.
 */
export class Skillset {
  readonly eyebrow = 'skillset.eyebrow';
  readonly heading = 'skillset.heading';
  readonly description =
    'skillset.description';
  readonly peelInstruction = 'skillset.peelInstruction';
  readonly peeled = signal(false);
  readonly peelMessage = 'skillset.peelMessage';

  readonly peelAssets = {
    front: '/images/optimized/peel_default.webp',
    arrow: '/images/03_Stickers/Arrow.png',
    back: '/images/optimized/peel_final.webp',
    transition: '/images/optimized/peel_transition.webp'
  };

  readonly additionalSkills = [
    { name: 'React', icon: '/icons/skills/React.png' },
    { name: 'Vue.Js', icon: '/icons/skills/Vue.Js.png' },
  ];
  readonly skills = [
    { name: 'HTML', icon: '/icons/skills/HTML.png' },
    { name: 'CSS', icon: '/icons/skills/CSS.png' },
    { name: 'Javascript', icon: '/icons/skills/Javascript.png' },
    { name: 'Typescript', icon: '/icons/skills/Typescript.png' },
    { name: 'Firebase', icon: '/icons/skills/Firebase.svg' },
    { name: 'RestAPI', icon: '/icons/skills/RestAPI.png' },
    { name: 'Angular', icon: '/icons/skills/Angular.png' },
    { name: 'Supabase', icon: '/icons/skills/Supabase.png' },
    { name: 'Scrum', icon: '/icons/skills/Scrum.png' },
    { name: 'Git', icon: '/icons/skills/Git.png' },
    { name: 'Material Design', icon: '/icons/skills/Materialdesign.png' },
  ];

  /**
   * Toggles the peeled state of the skill sticker.
   *
   * @returns Nothing.
   */
  togglePeel(): void {
    this.peeled.update((isPeeled) => !isPeeled);
  }
}
