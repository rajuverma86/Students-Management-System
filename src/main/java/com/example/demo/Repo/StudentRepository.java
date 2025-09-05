package com.example.demo.Repo;

import java.util.Optional;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.Entity.Student;

@Repository
public interface StudentRepository extends JpaRepository<Student,Integer>{

Optional<Student> findByEmailAndPassword(String email, String password);

Student findByEmail(String email);

Student findByPassword(String password);

Student findByPasswordAndEmail(String password, String email);



}
