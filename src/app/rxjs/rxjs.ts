import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, debounceTime, switchMap, takeUntil, tap, finalize, catchError, of, map } from 'rxjs';
import { Product } from '../services/product';

interface ProductCard {
  id: number;
  title: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-rxjslab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rxjs.html',
  styleUrls: ['./rxjs.css']
})
export class Rxjslab implements OnDestroy {

  private destroy$ = new Subject<void>();

  products: ProductCard[] = [];
  constructor(private product: Product) {}
   ngOnInit() {
    this.product.getProducts().pipe(

      takeUntil(this.destroy$),
      map(list => list.map(p => ({
              id: p.id,
              title: p.title,
              price: p.price,
              image: p.image
            })
      ))
    ).subscribe(data=>this.products=data)

  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

}

