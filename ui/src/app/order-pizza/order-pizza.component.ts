import { Component, inject, OnInit } from '@angular/core';
import { OrderService } from './order.service';
import { CartService } from '../cart.service';
import { Item } from '../models/Item';

@Component({
  selector: 'app-order-pizza',
  templateUrl: './order-pizza.component.html',
  styleUrls: ['./order-pizza.component.css']
})
export class OrderPizzaComponent implements OnInit {
  public items:Item[] = [];
  private orderService = inject(OrderService);
  private cartService = inject(CartService);
  
  ngOnInit() {
    this.orderService.getItems().subscribe((res) => {
      this.items = res;
    }, error => {
      console.log("error fetching items", error);
    });
  }

  catIngredients(ingredients:[{id:string, iname:string}]) {
    let ans = '';
    for (let i = 0; i < ingredients.length - 1; i++) {
      ans += ingredients[i].iname + ", ";
    }
    if (ingredients.length > 0) {
      ans += ingredients[ingredients.length - 1].iname;
    }
    return ans;
  }

  catToppings(toppings:[{id:string, tname:string, price:number}]) {
    let ans = '';
    for (let i = 0; i < toppings.length - 1; i++) {
      ans += toppings[i].tname + ", ";
    }
    if (toppings.length > 0) {
      ans += toppings[toppings.length - 1].tname;
    }
    return ans;
  }

  isInCart(id:string) {
    return this.cartService.hasItem(id);
  }

  handleCart(item:Item) {
    if (this.isInCart(item.id)) {
      this.cartService.removeItem(item.id);
    } else {
      this.cartService.addItem(item);
    }
  }
}
