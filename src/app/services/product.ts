import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root',
})
export class Product {

  private API = 'https://fakestoreapi.com/products';

    constructor(private http: HttpClient) {}
     getProducts() {
    return this.http.get<any[]>(this.API);
  }
  
}
