package com.example.studentmanagement.service;

import com.example.studentmanagement.dto.StudentRequest;
import com.example.studentmanagement.dto.StudentResponse;

import java.util.List;

public interface StudentService {
    
    StudentResponse createStudent(StudentRequest studentRequest);
    
    List<StudentResponse> getAllStudents();
    
    StudentResponse getStudentById(Long id);
    
    StudentResponse updateStudent(Long id, StudentRequest studentRequest);
    
    void deleteStudent(Long id);
    
    List<StudentResponse> searchStudentsByName(String name);
    
    List<StudentResponse> filterStudentsByDepartment(String department);
}