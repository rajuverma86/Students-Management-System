import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-forget',
  templateUrl: './forget.component.html',
  styleUrls: ['./forget.component.css']

})
export class ForgetComponent {
email:string="";
constructor(private studentService:StudentService,private router:Router){};


login()
{
this.router.navigate(['/login'])
}
verifyEmail()
{
this.studentService.verifyEmail(this.email).subscribe(
  {
  next:(res)=>
  {

    this.router.navigate(['update'] ,{ queryParams: { email: this.email } });
  },
  error:(err)=>
  {
console.log(err);
alert("Email Not Found");
  }
}

);
}
}
