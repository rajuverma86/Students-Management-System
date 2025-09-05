import { Component } from '@angular/core';
import { StudentService } from '../student.service';
import { Student } from '../student';
import { ActivatedRoute

 } from '@angular/router';
 import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-update-student',
  templateUrl: './update-student.component.html',
  styleUrls: ['./update-student.component.css']
})
export class UpdateStudentComponent {
  selectedFile:File|null=null;
  student:Student|null=null;
  errorMessage:string="";
  
  constructor( private route: ActivatedRoute,
    private studentService: StudentService,
    private router: Router) {};
    ngOnInit(): void {
    const email = this.route.snapshot.paramMap.get('email');
    if (email) {
      this.studentService.getStudentByEmail(email).subscribe(
        data => this.student = data,
        err => console.error(err)
      );
    }
  }
 onFileSelected(event:any)
{
  const file:File=event.target.files[0];
  if(file)
  {
    this.selectedFile=file;
  }

}

updateStudent(form:NgForm)
{
if(form.invalid&&!this.selectedFile)
{
this.errorMessage="Please fill all the details carefully..";
setTimeout(()=>
{
  this.errorMessage="";
},1000);

}
else{
 
  if(!this.student) return;
  
  this.studentService.updateStudent(this.student).subscribe(
    (res)=>
    {
      console.log("Student Updated Successfully ");
      alert("Student Updates Successfully");
     
      if (this.selectedFile && this.student) {
        const formData = new FormData();
        formData.append('email', this.student.email);
        formData.append('file', this.selectedFile);

        this.studentService.saveStudentImage(formData).subscribe(
          (response) => {
            
          },
          (error) => {
            alert("Photo upload failed");
            console.error("Photo upload error:", error);
          }
        );
      }
        this.router.navigate(['/student-list']); 
    },
    err=>
    {
      console.log(err);
    }
  );
}
}
cancelEdit()
{
        this.router.navigate(['/student-list']); 
}
clear()
{
  if(this.student) {
    this.student.name = '';
    this.student.age = 0;
    this.student.course = '';
    this.student.email = '';
    this.student.mobile_no = '';
    this.student.password = '';
    this.student.addresses= []
    }
  
}}
