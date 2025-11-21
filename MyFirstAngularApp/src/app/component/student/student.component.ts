import { AfterContentInit, Component, ContentChild, ContentChildren, Input } from '@angular/core';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements AfterContentInit{
  
  @Input()
   Students:any;
//  @ContentChild('header')
//  head;

//  ngAfterContentInit(){
//   console.log(this.head);
//   this.head.nativeElement.style.backgroundColor="red"
//  }
 @ContentChildren('header')
 head;

 ngAfterContentInit(){

  this.head.first.nativeElement.style.backgroundColor="yellow";
  this.head.last.nativeElement.style.backgroundColor="yellow";

 }

}
