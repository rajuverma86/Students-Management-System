import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../student.service';
import { Student } from '../student';

@Component({
  selector: 'app-password-update',
  templateUrl: './password-update.component.html',
  styleUrls: ['./password-update.component.css']
})
export class PasswordUpdateComponent {
password:string="";
new_password="";
loggedInStudent:Student|null=null
  constructor(private router:Router,private studentService:StudentService){};

ngOnInit():void{
 
    const stored = sessionStorage.getItem("student");
  if (stored) {
    this.loggedInStudent = JSON.parse(stored);
  };
}




  back()
  {
this.router.navigate(['/student-list']);
  }
  verifyPassword()
  {
    alert(this.loggedInStudent);
    if(this.loggedInStudent)
this.studentService.verifyPassword(this.loggedInStudent.email,this.password,this.new_password).subscribe(
  {
  next:(res)=>
  {
    alert("Password Updated Successfully!");
    this.router.navigate(['/student-list']);
  },
  error:(err)=>
  {
    console.log(err);
    alert("Password Update failed");

  }
}

);
  }
}
