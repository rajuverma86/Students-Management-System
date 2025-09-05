package com.example.demo.Controller;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.Entity.Student;

import com.example.demo.Service.StudentService;
@CrossOrigin(origins="http://localhost:4200")
@RestController
public class StudentController {
	@Autowired
private	StudentService studentService;
	@PostMapping("student")
	public Student saveStudent(@RequestBody Student student)
	{
		return studentService.saveStudent(student);
	}
	@GetMapping("student")
	public List<Student> getStudents()
	{
		return studentService.getStudents();
	}
@PutMapping("update")
public Student updateStudent(@RequestBody Student student)
{
	return studentService.updateStudent(student);
}
@DeleteMapping("deleteStudent")
public ResponseEntity<String>  deleteStudent(@RequestBody Student student){
	 return studentService.deleteStudent(student);
	 
}
//-----------------Login----------------------------
@PostMapping("login")
public ResponseEntity<?> loginStudent(@RequestBody Student student)
{
	return studentService.loginStudent(student);
}
//-----------------Forget Password-------------------
@PostMapping("resetPassword")
public ResponseEntity<String> resetPassword(@RequestBody Student student)
{
	return studentService.resetPassword(student);
}

//-------------------Verify Email-------------------
@PostMapping("verifyEmail")
public ResponseEntity<String> verifyEmail(@RequestBody Student student)
{
	return studentService.verifyEmail(student);
}

//------------------Get user by Email--------------------
@GetMapping("getStudentByEmail")
public Student getStudentByEmail(@RequestParam String email)
{
	return studentService.getStudentByEmail(email);
}
//====================Pagination=========================================
@GetMapping("getStudents")
public Page<Student> getAllStudents(@RequestParam int page, @RequestParam int size)
{
	return studentService.getAllStudents(page,size);
}
//=======================================Update Password=======================================
@PostMapping("updatePassword")
public ResponseEntity<String> updatePassword(@RequestParam String email,@RequestParam String password,String new_password)
{
	return studentService.updatePassword(email,password,new_password);
}
//===================================UploadImage=============================================
@PostMapping("uploadImage")
public ResponseEntity<String> uploadImage(@RequestParam String email,@RequestParam("file") MultipartFile file)
{
	return studentService.uploadImage(email,file);
}
//==================================Excel Api========================================================
@PostMapping("uploadStudents")
public ResponseEntity<String> uploadStudents(@RequestParam("file") MultipartFile file)
{
	return studentService.uploadStudents(file);
}
//=========================================GetImage=============================================
@GetMapping("getImage")
public ResponseEntity<byte[]> getImage(@RequestParam("email") String email) throws IOException
{
	return studentService.getImage(email);
}


}
