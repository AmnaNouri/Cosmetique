import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  imports: [CommonModule,FormsModule,RouterModule],  
   standalone: true, 
})
export class ContactComponent {
  contact = { name: '', email: '', message: '' };

  submitForm() {
    if(this.contact.name && this.contact.email && this.contact.message){
      alert('Merci pour votre message, nous vous répondrons bientôt !');
      this.contact = { name: '', email: '', message: '' };
    } else {
      alert('Veuillez remplir tous les champs.');
    }
  }
}
