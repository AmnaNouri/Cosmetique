import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly USERS_URL = 'assets/data/users.json';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.USERS_URL);
  }

  getUserById(id: number): Observable<any> {
    return this.http.get<any>(`${this.USERS_URL}?id=${id}`);
  }
}
