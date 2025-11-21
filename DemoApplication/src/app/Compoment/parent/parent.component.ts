import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent {

   name:string="Hanamant Pawar";
   senddate:string="";
   recivedata:string="";
   messagefromchild:string="";
    
   senddatafun(){
    this.recivedata=this.senddate;
   }
   recivedataa(data:string){
      this.messagefromchild=data;
   }
}
