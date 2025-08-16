import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { Subject, takeUntil, combineLatest } from 'rxjs';

import { StudentService } from '../../services/student.service';
import { StateService } from '../../services/state.service';
import { Student } from '../../models/student.model';

interface MonitorStudent {
  id: number;
  name: string;
  average: number;
  exams: number;
  status: 'Passed' | 'Failed';
}

@Component({
  selector: 'app-monitor-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatSelectModule
  ],
  templateUrl: './monitor-page.component.html',
  styleUrl: './monitor-page.component.scss'
})
export class MonitorPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  students: Student[] = [];
  monitorData: MonitorStudent[] = [];
  filteredMonitorData: MonitorStudent[] = [];
  
  availableIds: number[] = [];
  selectedIds: number[] = [];
  nameFilter = '';
  showPassed = true;
  showFailed = true;
  
  displayedColumns: string[] = ['id', 'name', 'average', 'exams', 'status'];

  constructor(
    private studentService: StudentService,
    private stateService: StateService
  ) {}

  ngOnInit(): void {
    // Load students and state
    combineLatest([
      this.studentService.getStudents(),
      this.stateService.filterState$
    ]).pipe(
      takeUntil(this.destroy$)
    ).subscribe(([students, filterState]) => {
      this.students = students;
      this.selectedIds = filterState.monitorIds || [];
      this.nameFilter = filterState.monitorNames || '';
      this.showPassed = filterState.monitorPassed ?? true;
      this.showFailed = filterState.monitorFailed ?? true;
      
      // Update available options
      this.availableIds = [...new Set(students.map(s => s.id))].sort();
      
      // Transform students to monitor data
      this.monitorData = students.map(student => ({
        id: student.id,
        name: student.name,
        average: student.grade,
        exams: 1, // Assuming 1 exam per student for now
        status: student.grade >= 65 ? 'Passed' : 'Failed'
      }));
      
      this.applyFilters();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  applyFilters(): void {
    // Save filter state
    this.stateService.updateFilterState({
      monitorIds: this.selectedIds,
      monitorNames: this.nameFilter,
      monitorPassed: this.showPassed,
      monitorFailed: this.showFailed
    });
    
    let filtered = [...this.monitorData];
    
    // Filter by selected IDs
    if (this.selectedIds.length > 0) {
      filtered = filtered.filter(student => this.selectedIds.includes(student.id));
    }
    
    // Filter by name
    if (this.nameFilter) {
      const nameFilterLower = this.nameFilter.toLowerCase();
      filtered = filtered.filter(student => 
        student.name.toLowerCase().includes(nameFilterLower)
      );
    }
    
    // Filter by status
    filtered = filtered.filter(student => {
      if (student.status === 'Passed' && !this.showPassed) return false;
      if (student.status === 'Failed' && !this.showFailed) return false;
      return true;
    });
    
    this.filteredMonitorData = filtered;
  }
}