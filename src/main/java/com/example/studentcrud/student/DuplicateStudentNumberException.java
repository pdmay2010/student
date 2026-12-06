package com.example.studentcrud.student;

public class DuplicateStudentNumberException extends RuntimeException {

    public DuplicateStudentNumberException(String studentNumber) {
        super("Student number '" + studentNumber + "' is already in use");
    }
}
