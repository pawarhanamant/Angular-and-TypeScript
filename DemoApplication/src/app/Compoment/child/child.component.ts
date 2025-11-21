import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})

export class ChildComponent {

  @Input()
  parent:string="";
    
  @Input()
  second:string="";

  @Output()
  childdata:EventEmitter<string> = new EventEmitter();
   
  toParent:string="";
   toparent(){
       this.childdata.emit(this.toParent);
   }
   senddataturant(){
    this.childdata.emit(this.toParent);
   }
}
