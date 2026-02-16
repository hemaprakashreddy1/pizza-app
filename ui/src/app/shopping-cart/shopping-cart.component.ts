import { Component, inject } from '@angular/core';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css']
})
export class ShoppingCartComponent {
  cartItems;
  cartToppings;
  
  private cartService = inject(CartService);
  constructor() {
    this.cartItems = this.cartService.cartItems;
    this.cartToppings = this.cartService.cartToppings;
  }

  getCartItemsArray() {
    return Array.from(this.cartItems.values());
  }

  getCartToppingsArray() {
    return Array.from(this.cartToppings.values());
  }

  removeCartItem(id:string) {
    this.cartService.removeItem(id);
  }

  getSubTotal() {
    return this.cartService.getItemTotalPrice();
  }

  getToppingsTotal() {
    return this.cartService.getToppingsTotalPrice();
  }

  processPayment() {
    console.log("order complete");
    this.clearCart();
  }

  clearCart() {
    this.cartService.clearCart();
  }
}
