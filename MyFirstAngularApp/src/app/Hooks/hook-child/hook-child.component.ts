import { AfterContentChecked, AfterContentInit, Component, ContentChild, DoCheck, ElementRef, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MassageService } from 'src/app/services/massage.service';

@Component({
  selector: 'app-hook-child',
  templateUrl: './hook-child.component.html',
  styleUrls: ['./hook-child.component.css']
})
export class HookChildComponent implements OnInit,OnChanges,DoCheck,AfterContentInit,AfterContentChecked {
  @Input()
  colparent:string
  @Input()
  parentproduct:any;

  @ContentChild('heading')
  parenthead:ElementRef;

  allmsage:any;
  constructor(private messages:MassageService){
    console.log(" child-Hooks called here");
  }
 

  ngOnInit(){
    console.log(" ngOnInit() called");
    this.allmsage=this.messages.getmassage();
  }
  ngOnChanges(changes: SimpleChanges): void {
      console.log("  ngOnChanges called");
      console.log(changes);
  }
  ngDoCheck(){
   console.log("  ngDoCheck() called");

  }
  ngAfterContentInit(){
  console.log("  ngAfterContentInit() called");
   this.parenthead.nativeElement.setAttribute('style',`color:${this.colparent}`);
  }
   ngAfterContentChecked(): void {
    console.log("  ngAfterContentInit() called");
   this.parenthead.nativeElement.setAttribute('style',`color:${this.colparent}`);
  
  }
}
