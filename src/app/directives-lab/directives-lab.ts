import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../directives/highlight';
import { UnlessDirective } from '../directives/unless';

@Component({
  selector: 'app-directives-lab',
  standalone: true,
  imports: [CommonModule, HighlightDirective, UnlessDirective],
  templateUrl: './directives-lab.html',
  styleUrls: ['./directives-lab.css']
})
export class DirectivesLab {
    show = true;
}
