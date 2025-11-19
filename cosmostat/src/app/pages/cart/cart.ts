import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart';
import { Product } from '../../core/models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
  imports: [CommonModule,FormsModule],  
   standalone: true, 
})
export class CartComponent implements OnInit {
  cartItems: (Product & { quantity: number })[] = [];
  total = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCart();
    this.updateTotal();
  }

  updateTotal() {
    this.total = this.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  removeItem(item: Product) {
    this.cartService.removeFromCart(item);
    this.cartItems = this.cartService.getCart();
    this.updateTotal();
  }
}
