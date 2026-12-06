package com.example.studentcrud.student;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Transactional(readOnly = true)
    public List<Student> findAll() {
        return studentRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Student findById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    @Transactional
    public Student create(Student student) {
        ensureStudentNumberIsAvailable(student.getStudentNumber(), null);
        return studentRepository.save(student);
    }

    @Transactional
    public Student update(Long id, Student formStudent) {
        Student student = findById(id);
        ensureStudentNumberIsAvailable(formStudent.getStudentNumber(), id);
        student.setStudentNumber(formStudent.getStudentNumber());
        student.setAge(formStudent.getAge());
        student.setName(formStudent.getName());
        return studentRepository.save(student);
    }

    @Transactional
    public void delete(Long id) {
        studentRepository.delete(findById(id));
    }

    private void ensureStudentNumberIsAvailable(String studentNumber, Long id) {
        boolean alreadyUsed = id == null
                ? studentRepository.existsByStudentNumber(studentNumber)
                : studentRepository.existsByStudentNumberAndIdNot(studentNumber, id);
        if (alreadyUsed) {
            throw new DuplicateStudentNumberException(studentNumber);
        }
    }
}
