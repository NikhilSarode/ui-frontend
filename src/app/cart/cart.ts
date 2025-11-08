import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html'
})
export class CartComponent implements OnInit {
  cartInfo: string = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getCartData().subscribe(data => {
      this.cartInfo = data;
    });
  }
}
