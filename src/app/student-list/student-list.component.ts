import { Component } from '@angular/core';
import { Student } from '../student';
import { StudentService } from '../student.service';
import { Address } from '../address';
import { Router } from '@angular/router';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from '../app.component';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css'],

})
export class StudentListComponent {
    student:Student=
  {
    name:'',
    course:'',
    age:0,
    email:'',
    password:'',
    mobile_no:'',
    addresses:[]
  };
email:string="";
page:number=0;
size:number=10;
totalPages:number=0;
pageSize:number=10;
totalElements:number=0;
students:Student[]=[];
loggedInStudent:Student|null=null;
password:string="";
confirm_password="";


constructor(private studentService:StudentService,private router:Router ,private appComponent:AppComponent) {};
ngOnInit():void{
  
  const stored = sessionStorage.getItem("student");
  if (stored) {
    this.loggedInStudent = JSON.parse(stored);
 this.getAllStudents();
}
};
// =======================prevPage====================================
prev()
{
  if(this.page>0)
  {
    this.page--;
    this.getAllStudents();
  }
}
// =============================NextPage================================
next()
{
  if(this.page<this.totalPages)
  {

    this.page++;
    this.getAllStudents();
  }
}
// ===================getStudents================================

getStudents()
{
  this.studentService.getStudents().subscribe(
    data=> this.students=data,
    err=>console.error(err)
  );
}

 logout() {
  sessionStorage.removeItem("student");
this.appComponent.checkLoginState();
  this.router.navigate(['/login']);

}
// ==========================Update Password==================================
verifyPassword()
{
  this.router.navigate(['/password-update']);
}

editStudents(student:Student)
{
this.router.navigate(['/update-student',student.email])
}



verifyEmail()
{
  if(this.loggedInStudent)
this.studentService.verifyEmail(this.loggedInStudent.email).subscribe(
  {
  next:(res)=>
  {

    this.router.navigate(['update'] ,{ queryParams: { email: this.loggedInStudent?.email } });
  }
,
  error:(err)=>
  {
console.log(err);
alert("Email Not Found");
  }
}

);
}


// -------------DeleteStudent--------------------------
deleteStudent(student:Student)
{
  if(confirm("Do you want to delete this student?"))
 {
this.studentService.deleteStudent(student).subscribe(
  (res)=>{
    console.log("Student deleded Successfully",res);
    alert("Student deleted Successfully");
  this.getAllStudents();

},
  (err)=>
  {
    console.log("Deleting Student Failed",err);
    alert("Student Deleting failed");
    this.getStudents();
  }
  
);
}
}
// ==================getStudentByPaginataion===================================
getAllStudents()
{
  return this.studentService.getAllStudents(this.page,this.size).subscribe(data=>
  {
    this.students=data.content;
    this.totalPages=data.totalPages;
    this.totalElements=data.totalElements;
  }
  );
}

}
