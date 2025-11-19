import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [CommonModule,FormsModule,RouterModule],  
   standalone: true, 
})
export class LoginComponent {
  user = { email: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    if (this.authService.login(this.user.email, this.user.password)) {
      alert('Connexion réussie !');
      this.router.navigate(['/']);
    } else {
      alert('Email ou mot de passe incorrect.');
    }
  }
}
