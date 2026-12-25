import { Injectable, signal } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private nextId = 1;

  // Store students
  private studentData = signal<Student[]>([]);

  // Read-only student list
  students = this.studentData.asReadonly();

  // Selected student for editing
  selectedStudent = signal<Student | null>(null);

  // Get all students
  getStudents(): Student[] {
    return this.students();
  }

  // Check duplicate email
  emailExists(email: string, excludeId?: number): boolean {

    return this.students().some(student =>
      student.email.trim().toLowerCase() ===
        email.trim().toLowerCase() &&
      student.id !== excludeId
    );
  }

  // Add Student
  addStudent(student: Omit<Student, 'id'>): boolean {

  console.log('NEW EMAIL:', student.email);

  console.log('EXISTING STUDENTS:', this.students());

  const duplicate = this.emailExists(student.email);

  console.log('DUPLICATE FOUND:', duplicate);

  if (duplicate) {
    console.log('Duplicate registration blocked');
    return false;
  }

  const newStudent: Student = {
    ...student,
    id: this.nextId++
  };

  this.studentData.update(students => [
    ...students,
    newStudent
  ]);

  console.log('Student added successfully');

  return true;
}

  // Search Students
  searchStudents(keyword: string): Student[] {

    const search = keyword.toLowerCase().trim();

    return this.students().filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }

  // Update Student
  updateStudent(updatedStudent: Student): boolean {

    if (this.emailExists(updatedStudent.email, updatedStudent.id)) {
      return false;
    }

    this.studentData.update(students =>
      students.map(student =>
        student.id === updatedStudent.id
          ? { ...updatedStudent }
          : student
      )
    );

    return true;
  }

  // Delete Student
  deleteStudent(id: number): void {

    this.studentData.update(students =>
      students.filter(student => student.id !== id)
    );
  }

  // Select Student for Editing
  editStudent(student: Student): void {

    this.selectedStudent.set({ ...student });
  }

  // Clear Selected Student
  clearSelectedStudent(): void {

    this.selectedStudent.set(null);
  }
}