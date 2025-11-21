import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Route } from '@angular/router';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  
  @Input()
  parent:string |undefined;
  @Output()
  SendData :EventEmitter<string>=new EventEmitter<string>();//this is class and object
  child :string ="Rohit tad";

  counter:number=0;


  sentdatatoparent(){
    this.SendData.emit(this.child);
  }
  sentdataTurant(){
    this.SendData.emit(this.child);
  }
  increment(){
     this.counter++;
  }
  decrement(){
    this.counter--;
  }
 
} 
