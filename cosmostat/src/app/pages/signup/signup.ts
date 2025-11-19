import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
  imports: [CommonModule,FormsModule,RouterModule],  
   standalone: true, 
})
export class SignupComponent {
  user = { name: '', email: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  signup() {
    if(this.user.name && this.user.email && this.user.password){
      this.authService.register(this.user.email, this.user.password);
      alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      this.router.navigate(['/login']);
    } else {
      alert('Veuillez remplir tous les champs.');
    }
  }
}
