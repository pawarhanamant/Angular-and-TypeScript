import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective implements OnChanges {

  @Input('appHighlight') appHighlight: string | undefined;

  constructor(private e1: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    this.renderer.setStyle(
      this.e1.nativeElement,
      'backgroundColor',
      this.appHighlight || 'yellow'   
    );
  }
}
