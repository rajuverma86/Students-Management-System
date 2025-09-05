import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { StudentService } from '../student.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-excel',
  templateUrl: './excel.component.html',
  styleUrls: ['./excel.component.css']
})
export class ExcelComponent {
selectedFile:File|null=null;
errorMessage:string="";
constructor(private studentService:StudentService, private router:Router){};

OnFileSelected(event:any)
{
  const file:File=event.target.files[0];
  if(file)
  {
    this.selectedFile=file;
  }
}
saveStudents(form:NgForm)
{
  if(!form)
  {
    this.errorMessage="Please Select  a file ";
    setTimeout(()=>
    
    {
      this.errorMessage="";
    },1000)
  }
  if(this.selectedFile)
  {
  const formData=new FormData();
  formData.append("file",this.selectedFile);
this.studentService.saveStudents(formData).subscribe(
(res)=>{console.log(res),
  alert("Student Data Saved")
},
(err)=>{
  console.log(err),
  alert("Student data saving failed")

}
);
  }
}
Back()
{
  this.router.navigate(['/save-student'])
}
}
