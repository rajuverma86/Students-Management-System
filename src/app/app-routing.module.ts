import { Component, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentComponent } from './student/student.component';
import { StudentListComponent } from './student-list/student-list.component';
import { Route } from '@angular/router';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ForgetComponent } from './forget/forget.component';
import { UpdateComponent } from './update/update.component';
import { UpdateStudentComponent } from './update-student/update-student.component';
import { PasswordUpdateComponent } from './password-update/password-update.component';
import { StudentDetailsComponent } from './student-details/student-details.component';
import { ExcelComponent } from './excel/excel.component';
const route:Routes=[

  {path:'',redirectTo:'login',pathMatch:'full'},
  {path:'login',component:LoginComponent},
  {path:'save-student',component:StudentComponent},
  {path:'student-list',component:StudentListComponent},
  {path:'forget',component:ForgetComponent},
  {path:'update',component:UpdateComponent},
{ path: 'update-student/:email', component: UpdateStudentComponent },
{path:'password-update',component:PasswordUpdateComponent},
{path:'student-details/:email',component:StudentDetailsComponent},
{path:'excel',component:ExcelComponent}

] 
 

@NgModule({
  declarations: [],
    imports: [RouterModule.forRoot(route)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
