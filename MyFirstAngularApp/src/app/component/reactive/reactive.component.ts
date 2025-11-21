import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs';

@Component({
  selector: 'app-reactive',
  templateUrl: './reactive.component.html',
  styleUrls: ['./reactive.component.css']
})
export class ReactiveComponent implements OnInit{

  myForm:FormGroup;
  constructor(private fb:FormBuilder){  
  }
  ngOnInit():void{
    this.myForm=this.fb.group({
      firstName:['',[Validators.required ,Validators.minLength(2)]],
      lastName:['',Validators.required],
      Email:['',Validators.required],
      address:this.fb.group({
          landmarc:[''],
          village:['']
      }),
      relative:this.fb.array([
        //  this.fb.control('',Validators.required)
        // this.createRelative()
      ])
    }); 
  }
  SubmitingFrom(){
    console.log(this.myForm.value);
    console.log(this.relatives);
  }

  clearfrom(){
    this.myForm.reset();
  }
  Loadfrom(){
    this.myForm.reset({
      firstName:"pawar",
      lastName:"tad",
      Email:"ppppp",
      address:{
           landmarc:"ppur",
           village:"solapur"
      },
      
    });
  }
 get relatives() {
  return this.myForm.get('relative') as FormArray;
}

 createRelative():FormGroup{
  return this.fb.group({
    name:['',Validators.required],
    realation:[''],
    mobile:['']
  });
 }

  addreative() {
  this.relatives.push(this.createRelative());
}

removerealtive(i){
  this.relatives.removeAt(i);

}
}
