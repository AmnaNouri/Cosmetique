import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly PRODUCTS_URL = 'assets/data/products.json'; // <-- correspond à src/assets/products.json

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.PRODUCTS_URL)
      .pipe(catchError(() => of([]))); // fallback pour éviter erreurs bloquantes
  }
}