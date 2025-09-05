import { Injectable } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { Student } from './student';
import { Observable } from 'rxjs';
import { PageResponse } from './page-response';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private http:HttpClient) { };
  saveStudent(student:Student):Observable<Student>
  {
return this.http.post<Student>("http://localhost:8080/student",student);
  }
  getStudents():Observable<Student[]>
  {
    return this.http.get<Student[]>("http://localhost:8080/student");
  }
  updateStudent(student:Student):Observable<Student[]>
  {
    return this.http.put<Student[]>("http://localhost:8080/update",student);
  }
  deleteStudent(student:Student):Observable<any>
  {
    return this.http.request('delete',"http://localhost:8080/deleteStudent",{body:student,responseType:'text'})
    }
    login(email:string,password:string):Observable<Student>
    {
      return this.http.post<Student>("http://localhost:8080/login",{email,password});
    }
    resetPassword(email:string,password:string)
    {
      return this.http.post("http://localhost:8080/resetPassword",{email,password},{responseType:'text'});
    }
    verifyEmail(email:string)
    {
      return this.http.post("http://localhost:8080/verifyEmail",{email},{responseType:'text'});
    }
    getStudentByEmail(email: string): Observable<Student> {
  return this.http.get<Student>(`http://localhost:8080/getStudentByEmail?email=${email}`);
}
getAllStudents(page:number,size:number):Observable<PageResponse>
{
return this.http.get<PageResponse>(`http://localhost:8080/getStudents?page=${page}&size=${size}`)
}
verifyPassword(email:string,password:string,new_password:string):Observable<any>
{
return this.http.post(`http://localhost:8080/updatePassword?email=${email}&password=${password}&new_password=${new_password}`,{},{responseType:'text'});
}
getStudentImage(email:string):Observable<Blob>
{
  return this.http.get(`http://localhost:8080/getImage?email=${email}`,{responseType:'blob'});
}
saveStudentImage(formData:FormData):Observable<any>
{

  return this.http.post(`http://localhost:8080/uploadImage`,formData,{responseType:'text'})
}
saveStudents(formData:FormData):Observable<any>
{
return this.http.post('http://localhost:8080/uploadStudents',formData,{responseType:'text'});
}
}