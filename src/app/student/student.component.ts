import { Component } from '@angular/core';
import { StudentService } from '../student.service';
import { Address } from '../address';
import { Student } from '../student';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent {
  selectedFile:File|null=null;
errorMessage:string="";
  student:Student=
  {
    name:'',
    course:'',
    age:0,
    email:'',
    password:'',
    mobile_no:'',
    addresses:[
      { village:'',city:'',pincode:'',state:'',country:'',address_type:''}
    ]
  
  };
constructor(private studentService:StudentService,private router:Router){};
ngOnInit():void
{
 
}
onFileSelected(event:any)
{
  const file:File=event.target.files[0];
  if(file)
  {
    this.selectedFile=file;
  }

}
showStudent()
{
  this.router.navigate(['/student-list'])
}
// -----------------Save Students--------------------------
saveStudent(form:NgForm) {
  if(form.invalid &&!this.selectedFile)
  {
  
    this.errorMessage="Please fill all the details Carefully..";
setTimeout(()=>
{
  this.errorMessage=""
},1000

);

    return;
  }

else{
  this.studentService.saveStudent(this.student).subscribe(
    (res) => {
      console.log("Student saved successfully", res);
      alert("Student saved successfully");

      
      if (this.selectedFile) {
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

      this.resetForm();
    },
    (err) => {
      console.error("Saving student failed", err);
      alert("Student saving failed");
    }
  );
}}
excel()
{
  this.router.navigate(['/excel']);
}

resetForm() {
  this.student = {
    name: '',
    course: '',
    age: 0,
    password: '',
    email: '',
    mobile_no: '',
    addresses: [ {village:'',city:'',pincode:'',state:'',country:'',address_type:''}]
  };
  this.selectedFile = null;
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
    this.student.addresses = [
{
  village:'',city:'',pincode:'',state:'',country:'',address_type:''
}

    ];
    

}}}
