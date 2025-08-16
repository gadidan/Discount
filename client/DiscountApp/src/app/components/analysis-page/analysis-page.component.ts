import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CdkDragDrop, CdkDrag, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { Subject, takeUntil, combineLatest } from 'rxjs';

import { StudentService } from '../../services/student.service';
import { StateService } from '../../services/state.service';
import { Student } from '../../models/student.model';

interface ChartData {
  id: string;
  title: string;
  description: string;
  position: 'topLeft' | 'topRight' | 'bottom';
}

@Component({
  selector: 'app-analysis-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    CdkDrag,
    CdkDropList
  ],
  templateUrl: './analysis-page.component.html',
  styleUrl: './analysis-page.component.scss'
})
export class AnalysisPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  students: Student[] = [];
  selectedIds: number[] = [];
  selectedSubjects: string[] = [];
  availableIds: number[] = [];
  availableSubjects: string[] = [];
  
  // Chart configurations
  charts: ChartData[] = [
    {
      id: 'chart1',
      title: 'Chart 1: Grades Average Over Time',
      description: 'Time series analysis for selected students',
      position: 'topLeft'
    },
    {
      id: 'chart2', 
      title: 'Chart 2: Student Averages',
      description: 'Individual performance for chosen IDs',
      position: 'bottom'
    },
    {
      id: 'chart3',
      title: 'Chart 3: Grade Averages per Subject', 
      description: 'Subject-based performance analysis',
      position: 'topRight'
    }
  ];
  
  topLeftChart: ChartData = this.charts[0];
  topRightChart: ChartData = this.charts[2];
  bottomChart: ChartData = this.charts[1];

  constructor(
    private studentService: StudentService,
    private stateService: StateService
  ) {}

  ngOnInit(): void {
    console.log('ngOnInit')
    // Load students and state
    combineLatest([
      this.studentService.getStudents(),
      this.stateService.filterState$
    ]).pipe(
      takeUntil(this.destroy$)
    ).subscribe(([students, filterState]) => {
      this.students = students;
      this.selectedIds = filterState.selectedIds;
      this.selectedSubjects = filterState.selectedSubjects;
      
      // Update available options
      this.availableIds = [...new Set(students.map(s => s.id))].sort();
      this.availableSubjects = [...new Set(students.map(s => s.subject))].sort();
    });
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy')

    this.destroy$.next();
    this.destroy$.complete();
  }

  updateSelection(): void {
    console.log('updateSelection')

    // Save filter state
    this.stateService.updateFilterState({
      selectedIds: this.selectedIds,
      selectedSubjects: this.selectedSubjects
    });
  }

  removeId(id: number): void {
    console.log('removeId')
    this.selectedIds = this.selectedIds.filter(selectedId => selectedId !== id);
    this.updateSelection();
  }

  removeSubject(subject: string): void {
    console.log('removeSubject')
    this.selectedSubjects = this.selectedSubjects.filter(selectedSubject => selectedSubject !== subject);
    this.updateSelection();
  }

  onChartDrop(event: CdkDragDrop<ChartData[]>): void {
    console.log('onChartDrop')
    const draggedChart = event.item.data as ChartData;
    const targetPosition = event.container.element.nativeElement.getAttribute('data-position');
    
    if (targetPosition === 'topLeft') {
      const oldChart = this.topLeftChart;
      this.topLeftChart = draggedChart;
      this.swapChartPositions(oldChart, draggedChart);
    } else if (targetPosition === 'topRight') {
      const oldChart = this.topRightChart;
      this.topRightChart = draggedChart;
      this.swapChartPositions(oldChart, draggedChart);
    } else if (targetPosition === 'bottom') {
      const oldChart = this.bottomChart;
      this.bottomChart = draggedChart;
      this.swapChartPositions(oldChart, draggedChart);
    }
  }

  private swapChartPositions(chart1: ChartData, chart2: ChartData): void {
    console.log('swapChartPositions')
    // Find which chart was replaced and update accordingly
    if (chart1.id === this.topLeftChart.id && chart1.id !== chart2.id) {
      this.updateChartPosition(chart1, chart2.position);
    } else if (chart1.id === this.topRightChart.id && chart1.id !== chart2.id) {
      this.updateChartPosition(chart1, chart2.position);
    } else if (chart1.id === this.bottomChart.id && chart1.id !== chart2.id) {
      this.updateChartPosition(chart1, chart2.position);
    }
  }

  private updateChartPosition(chart: ChartData, newPosition: 'topLeft' | 'topRight' | 'bottom'): void {
    console.log('updateChartPosition')
    if (newPosition === 'topLeft') {
      this.topLeftChart = chart;
    } else if (newPosition === 'topRight') {
      this.topRightChart = chart;
    } else if (newPosition === 'bottom') {
      this.bottomChart = chart;
    }
  }

  getChartDataSummary(chartType: string): string {
    console.log('getChartDataSummary')
    switch (chartType) {
      case 'timeAverage':
        if (this.selectedIds.length === 0) {
          return 'Select student IDs to view time series data';
        }
        return `Showing trends for ${this.selectedIds.length} selected student(s)`;
        
      case 'subjectAverage':
        if (this.selectedSubjects.length === 0) {
          return 'Select subjects to view performance breakdown';
        }
        return `Analyzing ${this.selectedSubjects.length} selected subject(s)`;
        
      case 'studentAverages':
        if (this.selectedIds.length === 0) {
          return 'Select student IDs to compare performance';
        }
        return `Comparing ${this.selectedIds.length} selected student(s)`;
        
      default:
        return 'Configure filters to view data';
    }
  }

  getTimeSeriesData(): { x: number, y: number }[] {
    console.log('getTimeSeriesData')
    // Mock time series data points
    return [
      { x: 10, y: 30 },
      { x: 30, y: 45 },
      { x: 50, y: 60 },
      { x: 70, y: 55 },
      { x: 90, y: 75 }
    ];
  }

  getSubjectAverages(): { name: string, average: number, percentage: number, color: string }[] {
    console.log('getSubjectAverages')
    const colors = ['#1976d2', '#388e3c', '#f57c00', '#d32f2f', '#7b1fa2'];
    
    if (this.selectedSubjects.length === 0) {
      return this.availableSubjects.map((subject, index) => {
        const students = this.students.filter(s => s.subject === subject);
        const average = students.length > 0 
          ? Math.round(students.reduce((sum, s) => sum + s.grade, 0) / students.length)
          : 0;
        
        return {
          name: subject,
          average,
          percentage: average,
          color: colors[index % colors.length]
        };
      });
    }
    
    return this.selectedSubjects.map((subject, index) => {
      const students = this.students.filter(s => s.subject === subject);
      const average = students.length > 0 
        ? Math.round(students.reduce((sum, s) => sum + s.grade, 0) / students.length)
        : 0;
      
      return {
        name: subject,
        average,
        percentage: average,
        color: colors[index % colors.length]
      };
    });
  }

  getSelectedStudentAverages(): { id: number, name: string, grade: number }[] {
    console.log('getSelectedStudentAverages')
    if (this.selectedIds.length === 0) {
      return this.students.slice(0, 5); // Show first 5 if none selected
    }
    
    return this.students.filter(student => this.selectedIds.includes(student.id));
  }
}

