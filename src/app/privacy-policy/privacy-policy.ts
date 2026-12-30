import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Footer } from '../shared/components/footer/footer';
import { Header } from '../shared/components/header/header';
import { OWNER } from '../shared/data/owner';

@Component({
  imports: [Header, Footer, TranslatePipe],
  selector: 'app-privacy-policy',
  styleUrl: '../legalnotice/legalnotice.scss',
  templateUrl: './privacy-policy.html',
})
export class PrivacyPolicy {
  protected readonly owner = OWNER;
  protected readonly sections = [
    {
      title: 'privacyPolicy.overviewHeading',
      paragraphs: ['privacyPolicy.overviewText'],
    },
    {
      title: 'privacyPolicy.hostingHeading',
      paragraphs: ['privacyPolicy.hostingText1', 'privacyPolicy.hostingText2'],
    },
    {
      title: 'privacyPolicy.contactHeading',
      paragraphs: [
        'privacyPolicy.contactText1',
        'privacyPolicy.contactText2',
        'privacyPolicy.contactText3',
      ],
    },
    {
      title: 'privacyPolicy.googleHeading',
      paragraphs: ['privacyPolicy.googleText'],
    },
    {
      title: 'privacyPolicy.storageHeading',
      paragraphs: ['privacyPolicy.storageText'],
    },
    {
      title: 'privacyPolicy.linksHeading',
      paragraphs: ['privacyPolicy.linksText'],
    },
    {
      title: 'privacyPolicy.rightsHeading',
      paragraphs: [
        'privacyPolicy.rightsText1',
        'privacyPolicy.rightsText2',
        'privacyPolicy.rightsText3',
      ],
    },
  ];
}
