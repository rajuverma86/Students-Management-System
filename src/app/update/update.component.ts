import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../student.service';
import { Route } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { AppComponent } from '../app.component';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent {
  password:string="";
  confirm_password:string="";
  email:string="";
  constructor(private route:ActivatedRoute,private router:Router,private studentService:StudentService,private appComponent:AppComponent){    this.email = this.route.snapshot.queryParamMap.get('email') || '';};
Back()
{
  

  const isLoggedIN=localStorage.getItem("isLoggedIN");
  if(isLoggedIN==='true')
  {
    this.router.navigate(['/student-list']);
  }
  else{
     if (this.appComponent && this.appComponent.checkLoginState) {
      this.appComponent.checkLoginState();
    }
  this.appComponent.checkLoginState();
this.router.navigate(['/login'])
  }
}
verifyPassword()
{
  if(this.password==this.confirm_password)
  {
    this.resetPassword();
  }
  else{
    console.log("Password does not match");
    alert("Password does not match");
  }
}
resetPassword()
{
 
this.studentService.resetPassword(this.email,this.password).subscribe(
  {
  next:(res)=>
  {
console.log(res);
alert("Password updated please login");
    this.router.navigate(['/login']);
  },
  error:(err)=>
  {
    console.log(err);
    alert("password reset failed");
  }
}
);
}}
