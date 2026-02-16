import { Component, inject, OnInit } from '@angular/core';
import { BuildService } from './build.service';
import { CartService } from '../cart.service';
import { Topping } from '../models/topping';
import { ExtendedTopping } from '../models/ExtendedTopping';

@Component({
  selector: 'app-build-pizza',
  templateUrl: './build-pizza.component.html',
  styleUrls: ['./build-pizza.component.css']
})
export class BuildPizzaComponent implements OnInit {
  toppings:ExtendedTopping[] = [];
  totalCost = 0;
  selectedCount = 0;

  private buildService = inject(BuildService);
  private cartService = inject(CartService);

  ngOnInit() {
    this.buildService.getToppings().subscribe((res: Topping[]) => {
      this.toppings = res.map(topping => ({...topping, checked: false}));
    }, error => {
      console.error("error fetching toppings ", error);
    });
  }

  toppingChanged(topping:ExtendedTopping) {
    if (topping.checked) {
      this.selectedCount++;
      this.totalCost += topping.price;
    } else {
      this.selectedCount--;
      this.totalCost -= topping.price;
    }
  }

  addToppingsToCart() {
    for (const topping of this.toppings) {
      if (topping.checked) {
        this.cartService.addTopping(topping);
      }
    }
  }
}
