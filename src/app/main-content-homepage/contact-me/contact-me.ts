import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

type ContactResponse = {
  success?: boolean;
  error?: string;
};

/**
 * Checks whether an unknown value is a contact endpoint response.
 *
 * @param value - Value to validate.
 * @returns Whether the value has a valid contact response shape.
 */
function isContactResponse(value: unknown): value is ContactResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    (!('success' in value) || typeof value.success === 'boolean') &&
    (!('error' in value) || typeof value.error === 'string')
  );
}

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-contact-me',
  styleUrl: './contact-me.scss',
  templateUrl: './contact-me.html',
})
/**
 * Displays the contact form and submits it to the PHP endpoint.
 */
export class ContactMe {
  readonly content = {
    eyebrow: 'contact.eyebrow',
    title: 'contact.title',
    paragraphs: ['contact.paragraph1', 'contact.paragraph2'],
    nameLabel: 'contact.nameLabel',
    namePlaceholder: 'contact.namePlaceholder',
    emailLabel: 'contact.emailLabel',
    emailPlaceholder: 'contact.emailPlaceholder',
    messageLabel: 'contact.messageLabel',
    messagePlaceholder: 'contact.messagePlaceholder',
    consent: 'contact.consent',
    privacyLink: 'contact.privacyLink',
    sendLabel: 'contact.sendLabel',
    sendingLabel: 'contact.sendingLabel',
    successMessage: 'contact.successMessage',
    errorMessage: 'contact.errorMessage',
  };

  protected readonly status = signal<FormStatus>('idle');
  protected readonly isSending = computed(() => this.status() === 'sending');

  readonly assets = {
    sticker:
      '/images/optimized/round_sticker.webp',
    stickerLogo: '/images/optimized/letter_n.png',
    arrow:
      '/icons/00_Hand-drawn%20lines/05_Contact/Color%20option%202.png',

  };

  /**
   * Prevents default submission and sends the form data to the contact endpoint.
   *
   * @param event - Form submission event.
   * @returns A promise that resolves when submission handling completes.
   */
  async onSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();

    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || this.isSending() || !form.reportValidity()) {
      return;
    }

    this.status.set('sending');
    try {
      await this.sendMessage(this.getPayload(form));
      form.reset();
      this.status.set('success');
    } catch {
      this.status.set('error');
    }
  }

  private getPayload(form: HTMLFormElement): ContactPayload {
    const formData = new FormData(form);
    return {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    };
  }

  private async sendMessage(payload: ContactPayload): Promise<void> {
    const response = await fetch('http://localhost:8000/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result: unknown = await response.json();

    if (!response.ok || !isContactResponse(result) || result.success !== true) {
      throw new Error(`Request failed: ${response.status}`);
    }
  }
}
