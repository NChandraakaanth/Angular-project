import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CounterStore {

  private _count = signal(0);

  readonly count = computed(() => this._count());

  increment() {
    this._count.update(v => v + 1);
  }

  decrement() {
    this._count.update(v => v - 1);
  }

  reset() {
    this._count.set(0);
  }
}
