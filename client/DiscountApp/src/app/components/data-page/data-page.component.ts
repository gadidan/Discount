import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Subject, takeUntil, combineLatest } from 'rxjs';

import { StudentService } from '../../services/student.service';
import { StateService } from '../../services/state.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-data-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './data-page.component.html',
  styleUrl: './data-page.component.scss'
})
export class DataPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  students: Student[] = [];
  filteredStudents: Student[] = [];
  paginatedStudents: Student[] = [];
  selectedStudent: Student | null = null;
  filterText = '';
  currentPage = 0;
  pageSize = 10;
  
  displayedColumns: string[] = ['id', 'name', 'grade', 'email', 'subject', 'city'];
  
  editStudent: Student = this.getEmptyStudent();

  constructor(
    private studentService: StudentService,
    private stateService: StateService
  ) {}

  ngOnInit(): void {
    // Load students and state
    combineLatest([
      this.studentService.getStudents(),
      this.stateService.filterState$,
      this.stateService.pageState$
    ]).pipe(
      takeUntil(this.destroy$)
    ).subscribe(([students, filterState, pageState]) => {
      this.students = students;
      this.filterText = filterState.dataFilter;
      this.currentPage = pageState.currentDataPage - 1; // Mat paginator is 0-based
      this.selectedStudent = pageState.selectedStudent;
      
      if (this.selectedStudent) {
        this.editStudent = { ...this.selectedStudent };
      }
      
      this.applyFilter();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  applyFilter(updateState: boolean = true): void {
    // Save filter state
    if (updateState) {
      this.stateService.updateFilterState({ dataFilter: this.filterText });
    }

    if (!this.filterText) {
    this.filteredStudents = [...this.students];
  } else {
    const filter = this.filterText.toLowerCase();
    this.filteredStudents = this.students.filter(student => {
      // ID:
      if (filter.startsWith('id:')) {
        const idValue = filter.substring(3);
        return student.id.toString().includes(idValue);
      }
      // grade> / grade<
      if (filter.includes('grade>')) {
        const g = parseInt(filter.split('grade>')[1], 10);
        return student.grade > g;
      }
      if (filter.includes('grade<')) {
        const g = parseInt(filter.split('grade<')[1], 10);
        return student.grade < g;
      }
      // general text
      return Object.values(student).some(v =>
        (v ?? '').toString().toLowerCase().includes(filter)
      );
    });
  }

  this.updatePaginatedData();
  }

  updatePaginatedData(): void {
    const startIndex = this.currentPage * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedStudents = this.filteredStudents.slice(startIndex, endIndex);
  }

  selectStudent(student: Student): void {
    this.selectedStudent = student;
    this.editStudent = { ...student };
    
    // Save selected student state
    this.stateService.updatePageState({ selectedStudent: student });
  }

  addStudent(): void {
    const newStudent: Student = {
      id: this.studentService.getNextId(),
      name: 'New Student',
      grade: 0,
      email: '',
      dateJoined: new Date(),
      address: '',
      city: '',
      country: 'Israel',
      zip: 0,
      subject: ''
    };
    
    this.studentService.addStudent(newStudent);
    this.selectStudent(newStudent);
  }

  removeStudent(): void {
    if (this.selectedStudent) {
      this.studentService.removeStudent(this.selectedStudent.id);
      this.selectedStudent = null;
      this.editStudent = this.getEmptyStudent();
      
      // Clear selected student state
      this.stateService.updatePageState({ selectedStudent: null });
    }
  }

  saveStudent(): void {
    if (this.selectedStudent && this.editStudent) {
      this.studentService.updateStudent(this.editStudent);
      this.selectedStudent = { ...this.editStudent };
      
      // Update selected student state
      this.stateService.updatePageState({ selectedStudent: this.selectedStudent });
    }
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    
    // Save page state
    this.stateService.updatePageState({ currentDataPage: this.currentPage + 1 });
    
    this.updatePaginatedData();
  }

  private getEmptyStudent(): Student {
    return {
      id: 0,
      name: '',
      grade: 0,
      email: '',
      dateJoined: new Date(),
      address: '',
      city: '',
      country: '',
      zip: 0,
      subject: ''
    };
  }
}