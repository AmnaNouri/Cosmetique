import { Injectable } from '@angular/core';

interface User {
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users: User[] = [
    { email: 'test@cosmostat.com', password: '123456' },
    { email: 'user@cosmostat.com', password: 'abcdef' }
  ];

  login(email: string, password: string): boolean {
    return this.users.some(user => user.email === email && user.password === password);
  }

  register(email: string, password: string) {
    this.users.push({ email, password });
  }
}
