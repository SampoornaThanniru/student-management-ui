import { Component, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

type StudentFormData = Omit<Student, 'id' | 'age'> & {
  age: number | null;
};

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  student: StudentFormData = {
    fullName: '',
    email: '',
    course: '',
    age: null
  };

  editingId: number | null = null;

  message = '';

  constructor(private studentService: StudentService) {

    effect(() => {

      const selected = this.studentService.selectedStudent();

      if (selected) {
        this.editingId = selected.id;

        this.student = {
          fullName: selected.fullName,
          email: selected.email,
          course: selected.course,
          age: selected.age
        };

        this.message = '';
      }
    });
  }

  saveStudent(): void {

    if (
      this.student.fullName.trim().length < 2 ||
      !this.student.email.trim() ||
      !this.student.course.trim() ||
      this.student.age === null ||
      !Number.isInteger(this.student.age) ||
      this.student.age < 16 ||
      this.student.age > 100
    ) {
      this.message = 'Please enter valid student details!';
      return;
    }

    const studentData = {
      fullName: this.student.fullName.trim(),
      email: this.student.email.trim(),
      course: this.student.course.trim(),
      age: this.student.age
    };

    let success = false;

    if (this.editingId !== null) {

      success = this.studentService.updateStudent({
        id: this.editingId,
        ...studentData
      });

      if (!success) {
        this.message = 'Email already registered!';
        return;
      }

      this.message = 'Student updated successfully!';

    } else {

      success = this.studentService.addStudent(studentData);

      if (!success) {
        this.message = 'Email already registered!';
        return;
      }

      this.message = 'Student added successfully!';
    }

    const successMessage = this.message;

    this.resetForm();

    this.message = successMessage;
  }

  resetForm(): void {

    this.student = {
      fullName: '',
      email: '',
      course: '',
      age: null
    };

    this.editingId = null;

    this.studentService.clearSelectedStudent();

    this.message = '';
  }
}