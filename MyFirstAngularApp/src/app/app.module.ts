import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TestComponent } from 'src/app/test.component';   
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeaComponent } from './component/homea/homea.component';
import { HighlightDirective } from './highlight.directive';
import { SqurePipe } from './pipes/squre.pipe';
import { ParentComponent } from './component/parent/parent.component';
import { ChildComponent } from './component/child/child.component';
import { VHashComponent } from './component/vhash/vhash.component';
import { StudentComponent } from './component/student/student.component';
import { RouterModule, Routes } from '@angular/router';
import { PagenotfoundComponent } from './component/pagenotfound/pagenotfound.component';
import { StudentsComponent } from './component/students/students.component';
import { StudentsDetailsComponent } from './component/students-details/students-details.component';
import { HookComponent } from './Hooks/hook/hook.component';
import { HookChildComponent } from './Hooks/hook-child/hook-child.component';
import { TdfComponent } from './component/tdf/tdf.component';
import { ReactiveModelComponent } from './component/reactive-model/reactive-model.component';
import { ReactiveComponent } from './component/reactive/reactive.component';
import { MyComponent } from './MYCom/my/my.component';


 let routes:Routes=[
  {path:'',redirectTo:'Vhaash',pathMatch:"full"},
  {path:'Vhaash',component:VHashComponent},
    {path:'parent',component:ParentComponent},
  {path:'child',component:ChildComponent},
  {path:'homea',component:HomeaComponent},
  {path:'Stu',component:StudentsComponent},
  {path:'StuDel/:rn',component:StudentsDetailsComponent},
  {path:'hooc',component:HookComponent},
  {path:'tdf',component:TdfComponent},
  {path:'Reactive',component:ReactiveComponent},
  {path:'**',component:PagenotfoundComponent}

  
]
@NgModule({
  declarations: [
    AppComponent,
    TestComponent,
    HomeaComponent,
    HighlightDirective,
    SqurePipe,
    ParentComponent,
    ChildComponent,
    VHashComponent,
    StudentComponent,
    PagenotfoundComponent,
    StudentsComponent,
    StudentsDetailsComponent,
    HookComponent,
    HookChildComponent,
    TdfComponent,
    ReactiveModelComponent,
    ReactiveComponent,
    MyComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(routes)
    ,ReactiveFormsModule
  ],
  providers: [],
   bootstrap: [AppComponent]
   // bootstrap: [HomeaComponent]
   //bootstrap: [ParentComponent]
  //  bootstrap:[VHashComponent]

})
export class AppModule { }
