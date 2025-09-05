import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StudentService } from '../student.service';
import { Student } from '../student';
import { Route } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css']
})
export class StudentDetailsComponent {
  student:Student | undefined;
  StudentImgUrl:any;
constructor(private route:ActivatedRoute,private studentService:StudentService){};
ngOnInit():void{
  const email=this.route.snapshot.paramMap.get('email');
if(email)
{
this.studentService.getStudentByEmail(email).subscribe(
  {
    next:(data)=>this.student=data,
    error:(err)=> console.log(err)
    

});
this.studentService.getStudentImage(email).subscribe(

  blob=>
  
    this.StudentImgUrl=URL.createObjectURL(blob),
    err=> console.log(err)
  
);


}
}

}
