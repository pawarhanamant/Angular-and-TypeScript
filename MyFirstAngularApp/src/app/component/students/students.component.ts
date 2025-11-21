import { Component } from '@angular/core';
import { StudentServiceService } from 'src/app/services/student-service.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent {

  student:any;
  constructor(private Studentservice:StudentServiceService){
    this.student= Studentservice.getAllStudent();
  }
}
