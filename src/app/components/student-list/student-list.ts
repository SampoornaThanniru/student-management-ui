import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  searchText = signal('');

  constructor(public studentService: StudentService) {}

  // Search students
  filteredStudents = computed(() => {

    const keyword = this.searchText().toLowerCase().trim();

    return this.studentService.students().filter(student =>
      student.fullName.toLowerCase().includes(keyword) ||
      student.email.toLowerCase().includes(keyword) ||
      student.course.toLowerCase().includes(keyword)
    );
  });

  // Edit student
  editStudent(student: Student): void {

    this.studentService.editStudent(student);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // Delete student
  deleteStudent(id: number): void {

    const confirmation = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmation) {
      this.studentService.deleteStudent(id);
    }
  }
}