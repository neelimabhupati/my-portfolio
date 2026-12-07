import { Component , input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-round-sticker',
  styleUrl: './round-sticker.scss',
  templateUrl: './round-sticker.html',
  host: { 'aria-hidden': 'true', '[class.sticker-green]': "color() === 'green'" },
})
/**
 * Displays a round decorative sticker.
 */
export class RoundSticker {
  /** Color of the sticker, teal or green. */
  color = input<'teal' | 'green'>('teal');
}