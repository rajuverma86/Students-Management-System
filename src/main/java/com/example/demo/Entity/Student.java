package com.example.demo.Entity;
import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name="student")
public class Student {
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
private int id;
private String name;
private int age;
private String course;
private String password;
private String email;
private String mobile_no;
String imagepath;
@OneToMany(mappedBy="student",cascade=CascadeType.ALL,orphanRemoval=true)
@JsonManagedReference
private List<Address> addresses=new ArrayList<>(); 


public void addAddress(Address address)
{
	addresses.add(address);
	address.setStudent(this); 
}  
 public void setAddresses(List<Address> addresses)
 {
	 this.addresses.clear();  
	 if(addresses!=null)
	 {
		 for(Address addr:addresses)
		 { 
			 addAddress(addr);
		 }
		 
	 }
	 
 }
// ========================get A Single Address======================================================
 public Address getAddress(AddressType type)
 {
	return addresses.stream()
			.filter(a->
			a.getAddress_type()==type)
			.findFirst()
			.orElse(null);
 }
//=========================Get Current Address===========================================
public Address getCurrentAddresses()
{
	return getAddress(AddressType.CURRENT);
}
//===================================getPermanentAddress==========================================
public Address getPermanentAddress() {
	return getAddress(AddressType.PERMANENT);

}


//=======================================================================================================================

}
