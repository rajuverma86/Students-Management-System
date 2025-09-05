package com.example.demo.Entity;




import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Address {
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private int id;
private String village;
private String city;
private String pincode;
private String state;
private String country;
@Enumerated(EnumType.STRING)
private AddressType address_type;  
@ManyToOne(cascade=CascadeType.ALL)
@JoinColumn(name="student_id",referencedColumnName="id" )
@JsonBackReference
private Student student;





 



}
