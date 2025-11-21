import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-homea',
  templateUrl: './homea.component.html',
  styleUrls: ['./homea.component.css']
})
export class HomeaComponent {
   
 // bgColor:string ='red';
    color:string= 'green'

  styling = {
    color: 'white',
    'background-color': 'green'
  };
  classes = {
  firstclass:true,
  secondclass:true
};
IsVisebal:Boolean=true;
names:string[]=["pawar","tad","gaicawad"]

constructor(private route:Router){

}

nagavtion(){
  console.log('nagavtion()');
  this.route.navigate(['parent']);
}

}

