import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/module/user';
import { UserService } from 'src/app/service/user.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {

  Users: User[] = [];
  message:string="user Loading"

  constructor(private userservice:UserService){}

  ngOnInit(): void {
    // this.Users = [
    //   { Userid: 1, name: "pawar", username: "pawar", email: "pawarhanamnt" },
    //   { Userid: 2, name: "tad", username: "pawar", email: "pawarhanamnt" },
    //   { Userid: 3, name: "raut", username: "pawar", email: "pawarhanamnt" },
    //   { Userid: 4, name: "xyz", username: "pawar", email: "pawarhanamnt" }


    // ]
    this.userservice.getuser().subscribe(
  
        (response)=>{
                  this.Users = response as User[];

        },
        (error)=>{
          this.message = error.message
        }
        )
    }
  
  
  }


