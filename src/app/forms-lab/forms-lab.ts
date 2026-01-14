import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-formslab',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './forms-lab.html',
  styleUrls: ['./forms-lab.css']
})
export class Formslab {

  // Template Form Model
  user = {
    name: '',
    email: ''
  };

  // Manual Reactive Form
  reactiveForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(4)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  submitTemplate() {
    alert('Template Form Submitted: ' + JSON.stringify(this.user));
  }

  submitReactive() {
    alert('Reactive Form Submitted: ' + JSON.stringify(this.reactiveForm.value));
  }
}
