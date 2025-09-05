package com.example.demo.Service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.Entity.Address;
import com.example.demo.Entity.AddressType;
import com.example.demo.Entity.Student;
import com.example.demo.Repo.StudentRepository;

@Service
public class StudentService {
@Autowired
private StudentRepository repo;
//===========================AddStudent=============================
public Student saveStudent(Student student)
{
	return repo.save(student);
}

//===============================GetStudents================================================
public List<Student> getStudents() {
	return repo.findAll();
}
//===============================Update Students================================================
public Student updateStudent( Student student) {
	Student students=repo.findById(student.getId())
            .orElseThrow(() -> new RuntimeException("Student not found with id: " + student.getId()));

students.setName(student.getName());
students.setAge(student.getAge());
students.setCourse(student.getCourse());
students.setMobile_no(student.getMobile_no());
students.setEmail(student.getEmail());
students.setPassword(student.getPassword());
Address address=student.getAddresses().get(0);
List<Address> addressess=new ArrayList<>();

	addressess.add(student.getAddress(address.getAddress_type()
			));
	students.setAddresses(addressess);



return repo.save(students);

}
//================================Delete Students===========================================

public ResponseEntity<String> deleteStudent(Student student) {
	 repo.deleteById(student.getId());
	 return ResponseEntity.ok("Student Deleted");
}
//------------------------Login----------------------
public ResponseEntity<?> loginStudent(Student student) {
    Optional<Student> optionalStudent =repo.findByEmailAndPassword(student.getEmail(),student.getPassword());
	if(optionalStudent.isPresent())
	{
	

		return ResponseEntity.ok(optionalStudent.get());
	}
	else
	{
		return ResponseEntity.status(401).body("Credentials Not found");
	}


}
//-----------------------------REset Password------------------------------------------

public ResponseEntity<String>  resetPassword(Student student) {
	Student students=repo.findByEmail(student.getEmail());
	if(students==null)
	{
		return ResponseEntity.status(401).body("Email not found");
	}
			

			
	students.setPassword(student.getPassword());
	repo.save(students);
	return ResponseEntity.ok("Password Changed");
}
//-------------------------verifyEmail------------------------------

public ResponseEntity<String> verifyEmail(Student student) {
Student students=repo.findByEmail(student.getEmail());
if(students==null)
{
	return ResponseEntity.status(401).body("Email does not Exist");
}
else
{
return	ResponseEntity.ok("Email Found");
}

}
public Student getStudentByEmail(String email) {
	return repo.findByEmail(email);
}
//=============================================Students With Pagination=================================

public Page<Student> getAllStudents(int page, int size) {
	return repo.findAll(PageRequest.of(page, size));
}

//==============================Password Update================================================
public ResponseEntity<String> updatePassword(String email,String password, String new_password) {
	Student student=repo.findByPasswordAndEmail(password,email);
	if(student==null)
	{
		return ResponseEntity.status(401).body("Enter Correct Old Password");
		
	}
	student.setPassword(new_password);
	repo.save(student);
	return ResponseEntity.ok("Password Updated");
}

//=================================UploadImage=======================================

public ResponseEntity<String> uploadImage(String email, MultipartFile file) {
	if(file==null||file.isEmpty())
	{
		ResponseEntity.badRequest().body("Image not uploaded");
	}
Student student =repo.findByEmail(email);
if(student==null)
{
	return ResponseEntity.status(401).body("Student Not Found");
}
String folder="C:/studentImages/";
try {
	Files.createDirectories(Paths.get(folder));
	String filename=folder+student.getId()+"_"+file.getOriginalFilename();
	file.transferTo(new java.io.File(filename));
	student.setImagepath(filename);
	repo.save(student);
	return ResponseEntity.ok("Image Uploaded Successfully");
	
} catch (IOException e) {
	e.printStackTrace();
}
return ResponseEntity.ok("Image Uploaded");
}

//===========================================GetImage=======================================

public ResponseEntity<byte[]> getImage(String email) throws IOException {
	Student students=repo.findByEmail(email);
			if(students==null)
	{
		return ResponseEntity.notFound().build();
	}
	String imgPath=students.getImagepath();
	if(imgPath==null)
	{
		return ResponseEntity.notFound().build();
	}
	
	else {
		java.io.File imgFile=new java.io.File(imgPath);
byte[] imgByte=Files.readAllBytes(imgFile.toPath());
String contentType=Files.probeContentType(imgFile.toPath());
if(contentType==null)
{ 
    contentType = "application/octet-stream"; 
}

	
return ResponseEntity.ok()
		.contentType(MediaType.parseMediaType(contentType))
		.body(imgByte);
	}

}

////=============================Upload Students========================================

public ResponseEntity<String> uploadStudents(MultipartFile file) {
if(file.isEmpty())
{
	return ResponseEntity.badRequest().body("File Not Found");
}

 try {
	List<Student>  students = excelToStudents(file.getInputStream());
	repo.saveAll(students);
	return ResponseEntity.ok("Students Saved Successfull.. Count:"+students.size());
} catch (IOException e) {
	e.printStackTrace();
	return ResponseEntity.status(500).body("Students not saved");
}

}
//===========================================Excel to Students =================================
private List<Student> excelToStudents(InputStream inputStream) throws IOException  {
	List<Student> students =new ArrayList<>();
	Workbook workbook=new XSSFWorkbook(inputStream);
	Sheet sheet=workbook.getSheetAt(0);
	for(int i=1;i<=sheet.getLastRowNum()-1;i++)
	{
		Row row=sheet.getRow(i);
		if(row==null) continue;
		Student student=new Student();
		
		Cell cell;
		cell=row.getCell(0);
		if(cell!=null)student.setName(row.getCell(0).getStringCellValue());
cell=row.getCell(1);
if(cell!=null) student.setAge((int)cell.getNumericCellValue());

cell=row.getCell(2);
if(cell!=null)student.setCourse(cell.getStringCellValue());

cell=row.getCell(3);
if(cell!=null)
if(cell.getCellType()==CellType.NUMERIC)
{
	 student.setPassword(String.valueOf((long)cell.getNumericCellValue()));
}
else {
		student.setPassword(cell.getStringCellValue());
}

cell=row.getCell(4);
if(cell!=null)
	student.setEmail(cell.getStringCellValue());		

cell=row.getCell(5);
if(cell!=null)
if(cell.getCellType()==CellType.NUMERIC)
{
student.setMobile_no(String.valueOf((long) cell.getNumericCellValue()));
}else
{
student.setMobile_no(cell.getStringCellValue());
}
//		======================Permanent================================
Address permanent=new Address();
cell=row.getCell(6);
if(cell!=null)permanent.setVillage(cell.getStringCellValue());
		
cell=row.getCell(7);
if(cell!=null)permanent.setCity(cell.getStringCellValue());
		
cell=row.getCell(8);
if(cell!=null)
{
if(cell.getCellType()==CellType.NUMERIC)
{
permanent.setPincode(String.valueOf((long) cell.getNumericCellValue()));
}
else
	{
 permanent.setPincode(cell.getStringCellValue());
	
	}
}

		
cell=row.getCell(9);
if(cell!=null)permanent.setState(cell.getStringCellValue());
		
cell=row.getCell(10);
if(cell!=null)permanent.setCountry(cell.getStringCellValue());

cell=row.getCell(11);
if(cell!=null)
	permanent.setAddress_type(AddressType.valueOf(cell.getStringCellValue().toUpperCase()));
		

//================================Current=====================================
Address current=new Address();

cell=row.getCell(12);
if(cell!=null)
	{
	current.setVillage(cell.getStringCellValue());
	
	}


cell=row.getCell(13);
if(cell!=null) 
	{
	current.setCity(cell.getStringCellValue());
	}


cell=row.getCell(14);
if(cell!=null)
{
	current.setPincode(String.valueOf((long) cell.getNumericCellValue()));

}	


	
cell=row.getCell(15);
if(cell!=null)
{

 
	current.setState(cell.getStringCellValue());
}

cell=row.getCell(16);
if(cell!=null)
{

 current.setCountry(cell.getStringCellValue());

}


cell=row.getCell(17);
if(cell!=null)
{
	

 current.setAddress_type(AddressType.valueOf(cell.getStringCellValue().toUpperCase()));

}

List<Address> addressList=new ArrayList<>();
addressList.add(current);
addressList.add(permanent);
student.setAddresses(addressList);
		students.add(student);
		
	}
	workbook.close();
	return students;
}


}
