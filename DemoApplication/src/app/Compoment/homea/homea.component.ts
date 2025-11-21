import { Component } from '@angular/core';

@Component({
  selector: 'app-homea',
  templateUrl: './homea.component.html',
  styleUrls: ['./homea.component.css']
})
export class HomeaComponent {
   
  name:string="Pawar";
  // isDesable:boolean=true;
    isDesable:boolean=false;
     
    demo:string="user";

    count:number=0;
    increment(){
      this.count++;
    }
      
    Styling={
      color:'red',
      'background-color': 'green'

    };
    classes={
      FirstClass :true,
      SecondClass:true
    };
    // isVisablal:boolean=true;
        isVisablal:boolean=false;
        // IsAdmin:boolean=true;
      IsAdmin:boolean=false;
      color:string="white";


}
