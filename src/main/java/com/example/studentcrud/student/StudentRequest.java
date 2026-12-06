package com.example.studentcrud.student;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record StudentRequest(
        @NotBlank(message = "Student number is required")
        @Size(max = 30, message = "Student number must be 30 characters or fewer")
        String studentNumber,

        @NotNull(message = "Age is required")
        @Min(value = 1, message = "Age must be at least 1")
        @Max(value = 120, message = "Age must be 120 or less")
        Integer age,

        @NotBlank(message = "Student name is required")
        @Size(max = 100, message = "Student name must be 100 characters or fewer")
        String name) {

    public Student toStudent() {
        return new Student(studentNumber, age, name);
    }
}
