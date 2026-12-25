import { Component, computed } from '@angular/core';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(private studentService: StudentService) {}

  totalStudents = computed(() =>
    this.studentService.students().length
  );
}