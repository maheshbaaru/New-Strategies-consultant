import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly whatsappNumber = '919959651194';
  readonly currentYear = new Date().getFullYear();

  enquiry = {
    name: '',
    phone: '',
    service: '',
    location: '',
    details: ''
  };

  selectService(service: string): void {
    this.enquiry.service = service;
  }

  sendEnquiry(): void {
    const message = [
      'Hello New Strategies Consultant! I would like to discuss a construction project.',
      '',
      `Name: ${this.enquiry.name.trim()}`,
      `Phone: +91 ${this.enquiry.phone.trim()}`,
      `Service: ${this.enquiry.service}`,
      `Project location: ${this.enquiry.location.trim()}`,
      `Project details: ${this.enquiry.details.trim()}`
    ].join('\\n');

    const whatsappUrl = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }
}
