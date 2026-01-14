import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CounterStore } from '../services/counter-store';

@Component({
  selector: 'app-state-playground',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './state-playground.html',
  styleUrls: ['./state-playground.css']
})
export class StatePlayground {

  // Global Store Instance
  constructor(public store: CounterStore) {}

}
