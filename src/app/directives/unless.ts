import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appUnless]',
  standalone: true
})
export class UnlessDirective {

  constructor(
    private template: TemplateRef<any>,
    private container: ViewContainerRef
  ) {}

  @Input() set appUnless(condition: boolean) {
    this.container.clear();
    if (!condition) this.container.createEmbeddedView(this.template);
  }
}
