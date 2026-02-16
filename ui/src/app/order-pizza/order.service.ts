import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Item } from '../models/Item';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private url = "http://localhost:3000";

  private httpClient = inject(HttpClient);

  getItems() {
    return this.httpClient.get<Item[]>(this.url + "/items");
  }
}
