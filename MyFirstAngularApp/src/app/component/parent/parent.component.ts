import { AfterContentChecked, AfterViewChecked, AfterViewInit, Component, ElementRef, ViewChild, ViewChildren} from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent implements AfterViewInit,AfterViewChecked
 {
   
  name:string ="Hanmant pawar"
  bgcolor:string="yellow"
   
  fromchild:string|undefined;

  resevedata(data:any){
    this.fromchild=data;
  }
  @ViewChild('heading')
  heading!:ElementRef;

  @ViewChildren('para')
  para;

  @ViewChild('child')
  Childedata;


  constructor(){
   // console.log(this.heading);
  }
  ngAfterViewChecked(){
            this.heading.nativeElement.style.backgroundColor=this.bgcolor;

  }
  ngAfterViewInit(){
    console.log(this.heading?.nativeElement);
    console.log(this.heading?.nativeElement.innerText);
    this.heading.nativeElement.style.color='red';
        this.heading.nativeElement.style.backgroundColor=this.bgcolor;


    this.para.first.nativeElement.style.color='green';
  }

  inc(){
    this.Childedata.increment();
  }
  dec(){
    this.Childedata.decrement();
  }

}
