import { Component, inject } from '@angular/core';
import { CartService } from './cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  private cartService = inject(CartService);

  cartSize() {
    return this.cartService.cartItems.size;
  }
  title = 'ui';
}
