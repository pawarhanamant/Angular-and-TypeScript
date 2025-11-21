import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-students-details',
  templateUrl: './students-details.component.html',
  styleUrls: ['./students-details.component.css']
})
export class StudentsDetailsComponent {
   selectedRollnumber:number=1;
     studentss:any;
     selected:string;
     selectedbatch:number;
     constructor(private rout:ActivatedRoute){
         this.selectedRollnumber=rout.snapshot.params['rn'];
         for(let s of this.student){
          if(s.Rollnumber==this.selectedRollnumber){
                this.selected = s.sname;       
                this.selectedbatch = s.batch;
          }

         }
     }
   student=[
    {Rollnumber:1,sname:"Pawar",city:"ppur",batch:26},
    {Rollnumber:2,sname:"Tad",city:"ppur",batch:26},
    {Rollnumber:3,sname:"Late",city:"ppur",batch:26},
    {Rollnumber:4,sname:"Spte",city:"ppur",batch:26},
    {Rollnumber:5,sname:"mane",city:"ppur",batch:26},


  ]

}


