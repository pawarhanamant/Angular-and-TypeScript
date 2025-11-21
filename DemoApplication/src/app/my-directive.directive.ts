import { Directive,ElementRef ,Renderer2} from '@angular/core';

@Directive({
  selector: '[appMyDirective]'
})
export class MyDirectiveDirective {

    constructor(private e1: ElementRef, private renderer: Renderer2)
{ 
    renderer.setStyle(
      e1.nativeElement,
      'backgroundColor', 'yellow')
  }

}
