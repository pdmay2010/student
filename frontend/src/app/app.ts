import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Student, StudentRequest } from './student.model';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly studentService = inject(StudentService);

  students: Student[] = [];
  formModel = {
    studentNumber: '',
    name: '',
    age: null as number | null,
  };
  editingId: number | null = null;
  loading = false;
  saving = false;
  deletingId: number | null = null;
  message = '';
  errorMessage = '';

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';
    this.studentService.findAll().subscribe({
      next: (students) => {
        this.students = students;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.getErrorMessage(error);
        this.loading = false;
      },
    });
  }

  saveStudent(form: NgForm): void {
    const age = this.formModel.age;
    if (form.invalid || age === null) {
      form.control.markAllAsTouched();
      return;
    }

    const request: StudentRequest = {
      studentNumber: this.formModel.studentNumber.trim(),
      name: this.formModel.name.trim(),
      age,
    };
    const request$ =
      this.editingId === null
        ? this.studentService.create(request)
        : this.studentService.update(this.editingId, request);

    this.saving = true;
    this.errorMessage = '';
    request$.subscribe({
      next: () => {
        this.message =
          this.editingId === null
            ? 'Student created successfully.'
            : 'Student updated successfully.';
        this.saving = false;
        this.resetForm(form);
        this.loadStudents();
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.getErrorMessage(error);
        this.saving = false;
      },
    });
  }

  editStudent(student: Student): void {
    this.editingId = student.id;
    this.formModel = {
      studentNumber: student.studentNumber,
      name: student.name,
      age: student.age,
    };
    this.message = '';
    this.errorMessage = '';
  }

  cancelEdit(form: NgForm): void {
    this.resetForm(form);
  }

  deleteStudent(student: Student): void {
    if (!window.confirm(`Delete ${student.name}?`)) {
      return;
    }

    this.deletingId = student.id;
    this.errorMessage = '';
    this.studentService.delete(student.id).subscribe({
      next: () => {
        this.message = 'Student deleted successfully.';
        this.deletingId = null;
        this.loadStudents();
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = this.getErrorMessage(error);
        this.deletingId = null;
      },
    });
  }

  private resetForm(form: NgForm): void {
    this.editingId = null;
    this.formModel = { studentNumber: '', name: '', age: null };
    form.resetForm(this.formModel);
  }

  private getErrorMessage(error: HttpErrorResponse): string {
    const responseMessage = error.error?.message;
    if (typeof responseMessage === 'string') {
      return responseMessage;
    }
    return error.message || 'The request could not be completed.';
  }
}
