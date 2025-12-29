import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {

  contact = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  submitForm() {
    if (!this.contact.name || !this.contact.email || !this.contact.message) {
      alert('Please fill all required fields');
      return;
    }

    console.log('Contact Form Data:', this.contact);

    alert('Thank you! We will contact you soon.');

    // Reset form
    this.contact = {
      name: '',
      email: '',
      phone: '',
      message: ''
    };
  }
}
