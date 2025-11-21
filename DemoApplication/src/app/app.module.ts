import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
 import { DTestComponent } from './test.component';
import { HomeaComponent } from './Compoment/homea/homea.component'
import { FormsModule } from '@angular/forms';
import { MyDirectiveDirective } from './my-directive.directive';
import { HomebComponent } from './homeb/homeb.component';
import { ParentComponent } from './Compoment/parent/parent.component';
import { ChildComponent } from './Compoment/child/child.component';
import { Route, RouterModule, Routes } from '@angular/router';

let router:Routes = [
  {path:"child",component:ChildComponent},
  {path:"homea",component:HomeaComponent},
  {path:"homeb",component:HomebComponent},
  {path:"parent",component:ParentComponent},
  {path:"",component:HomeaComponent},
  { path: "", redirectTo: "homea", pathMatch: "full" }

]
@NgModule({
  declarations: [
    AppComponent,
    DTestComponent,
    HomeaComponent,
    MyDirectiveDirective,
    HomebComponent,
    ParentComponent,
    ChildComponent,
    
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(router)

  ],
  providers: [],
  bootstrap: [AppComponent]
    // bootstrap: [ParentComponent]

})
export class AppModule { }
