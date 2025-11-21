import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
  //   styles:[`
      
  //     h1{
  //       color :red;

  //     }
  //   `,
  // ],
})
export class AppComponent {
  title = 'MyFirstAngularApp';
  name :string ="Pawar";
  today: Date = new Date(); 
  fees:number=30000;
  isDisabled : boolean = false;

  counter:number = 1;
  incriment(){
    this.counter++;
  }
  des:string ="angular";
}
