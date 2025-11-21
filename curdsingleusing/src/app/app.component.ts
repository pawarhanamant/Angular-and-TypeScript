import { Component } from '@angular/core';
import { User } from './module/user';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  users :User[]= [
    {userId : 1,name:"pawar",city:"pune"},
    {userId : 2,name:"tad",city:"mumbai"},
    {userId : 3,name:"shinde",city:"solapur"},
    {userId : 4,name:"jadhav",city:"ppur"},
  ];
  IsEdit:boolean=false;
  user:User=new User();
  addfun(){
    this.users.push(this.user);
    this.user=new User();
  }
  editfun(id:number){
    let founduser:User|any= this.users.find((u)=>u.userId==id);
    this.user=founduser;
    this.IsEdit=true;
  }
  Updatefun(id:number){
     let exsits:User|any=this.users.find((u)=>u.userId==id);
     let index = this.users.indexOf(exsits);

     this.users[index].name=this.user.name;
     this.users[index].city=this.user.city;
     this.IsEdit=false;
     this.user=new User();
  }
  deletefun(id:number,name:string){
    let exsits:User|any=this.users.find((u)=>u.userId==id);
     let index = this.users.indexOf(exsits);

     this.users.splice(index,1);
  }
}
