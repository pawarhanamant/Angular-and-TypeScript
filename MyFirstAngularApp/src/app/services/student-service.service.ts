import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentServiceService {

  constructor() { }

  getAllStudent(){
    return [
    {Rollnumber:1,sname:"Pawar",city:"ppur",batch:26},
    {Rollnumber:2,sname:"Tad",city:"ppur",batch:26},
    {Rollnumber:3,sname:"Late",city:"ppur",batch:26},
    {Rollnumber:4,sname:"Spte",city:"ppur",batch:26},
    {Rollnumber:5,sname:"mane",city:"ppur",batch:26},


  ]

  }

}
