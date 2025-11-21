import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/Module/user';
import{LocalStorage}from 'src/app/helper/helper'

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
 
users:User[]=[];
  stroage = new LocalStorage();
    ngOnInit(): void {

      this.users=this.stroage.Get('users')||[];
  }

}
