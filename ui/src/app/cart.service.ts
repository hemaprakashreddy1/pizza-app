import { Injectable} from '@angular/core';
import { CartItem } from './models/CartItem';
import { Item } from './models/Item';
import { ExtendedTopping } from './models/ExtendedTopping';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems;
  cartToppings;
  constructor() {
    this.cartItems = new Map<string, CartItem>;
    this.cartToppings = new Map<string, ExtendedTopping>;
  }

  addItem(item:Item) {
    this.cartItems.set(item.id, {...item, count:1});
  }

  removeItem(id:string) {
    this.cartItems.delete(id);
  }

  hasItem(id:string) {
    return this.cartItems.has(id);
  }

  addTopping(topping:ExtendedTopping) {
    this.cartToppings.set(topping.id, topping);
  }

  getItemTotalPrice() {
    let ans = 0;
    for (const item of this.cartItems.values()) {
      ans += item.price * item.count;
    }
    return ans;
  }

  getToppingsTotalPrice() {
    let ans = 0;
    for (const topping of this.cartToppings.values()) {
      ans += topping.price;
    }
    return ans;
  }

  clearCart() {
    this.cartItems.clear();
    this.cartToppings.clear();
  }
}
