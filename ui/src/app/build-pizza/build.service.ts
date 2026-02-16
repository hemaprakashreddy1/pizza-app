import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Topping } from '../models/topping';

@Injectable({
  providedIn: 'root'
})
export class BuildService {
  url = "http://localhost:3000";

  private httpClient = inject(HttpClient);

  getToppings() {
    return this.httpClient.get<Topping[]>(this.url + "/toppings");
  }
}
