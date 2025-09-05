import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StudentComponent } from './student/student.component';
import {HttpClientModule} from '@angular/common/http'
import {FormsModule} from '@angular/forms';
import { StudentListComponent } from './student-list/student-list.component';
import { AppRoutingModule } from './app-routing.module'
import { RouterModule } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ForgetComponent } from './forget/forget.component';
import { UpdateComponent } from './update/update.component';
import { UpdateStudentComponent } from './update-student/update-student.component';
import { PasswordUpdateComponent } from './password-update/password-update.component';
import { StudentDetailsComponent } from './student-details/student-details.component';
import { ExcelComponent } from './excel/excel.component';

@NgModule({
  declarations: [
    AppComponent,
    StudentComponent,
    StudentListComponent,
    LoginComponent,
    ForgetComponent,
    UpdateComponent,
    UpdateStudentComponent,
    PasswordUpdateComponent,
    StudentDetailsComponent,
    ExcelComponent,
  ],
  imports: [
    BrowserModule,HttpClientModule,FormsModule, AppRoutingModule,RouterModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
