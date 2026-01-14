import { Component, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Todo {
  id: number;
  task: string;
  completed: boolean;
}

@Component({
  selector: 'app-signalslab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './signalslab.html',
  styleUrls: ['./signalslab.css'],
})
export class Signalslab {

  counter = signal<number>(0);

  DoubleCount = computed(() => this.counter() * 2);

  todos = signal<Todo[]>([
  ]);

  constructor() {
    effect(() => {
      console.log("count:", this.counter());
      console.log("todos:", this.todos());
    });
  }

  increase() {
    this.counter.update(v => v + 1);
  }

  decrease() {
    this.counter.update(v => v - 1);
  }

  reset() {
    this.counter.set(0);
  }

  addTask(task: string) {
    if (!task.trim()) return;

    this.todos.update(list => [
      ...list,
      { id: Date.now(), task, completed: false }
    ]);
  }

  toggleTask(id: number) {
    this.todos.update(list =>
      list.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  removeTask(id: number) {

    this.todos.update(list => list.filter(t => t.id !== id));
  }
}
