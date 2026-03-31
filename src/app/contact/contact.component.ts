import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-contact',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  contactForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      const { name, email, phone, subject, message } = this.contactForm.value;
      console.log('Contact form submitted:', this.contactForm.value);      

      const recipient = 'akpnman@gmail.com';
      const mailSubject = encodeURIComponent(`Contact Form: ${subject}`);
      const mailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
      );

      // NOTE: mailto URI cannot force sender address. We include sender in body and reply-to data.
      const mailtoLink = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}&cc=${encodeURIComponent(email)}`;

      window.location.href = mailtoLink;

      alert('Thank you for your message! A draft email has been opened to akpnman@gmail.com.');
      this.contactForm.reset();
    }
  }

  onReset() {
    this.contactForm.reset();
  }
}
