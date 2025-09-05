import { Component } from '@angular/core';
import { StudentService } from '../student.service';
import { Router } from '@angular/router';
import { AppComponent } from '../app.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
email:string="";
password:string="";
constructor(private studentService:StudentService ,private router:Router,private appComponent:AppComponent) {};
ngOnInit()
{
  this.appComponent.checkLoginState();
  

}
  forget()
{
  this.router.navigate(['/forget']);
}
login() {
  this.studentService.login(this.email, this.password).subscribe({
    next: (res) => {
    sessionStorage.setItem("student", JSON.stringify(res)); 
  this.appComponent.checkLoginState();
      this.router.navigate(['/student-list']);
    },
    error: (err) => {
      alert('Invalid credentials or server error!');
    }
  });
}
  
  
}

