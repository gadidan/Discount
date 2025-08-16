import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  public students$ = this.studentsSubject.asObservable();

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData(): void {
    const mockStudents: Student[] = [
      {
        id: 30000001,
        name: "Name1",
        grade: 94,
        email: "user1@example.com",
        dateJoined: new Date("2025-08-10"),
        address: "Address 1 Main St",
        city: "Tel Aviv",
        country: "Israel",
        zip: 5306000,
        subject: "Math"
      },
      {
        id: 30000002,
        name: "Name2", 
        grade: 87,
        email: "user2@example.com",
        dateJoined: new Date("2025-07-15"),
        address: "Address 2 Second St",
        city: "Jerusalem",
        country: "Israel",
        zip: 9100000,
        subject: "Science"
      },
      {
        id: 30000003,
        name: "Name3",
        grade: 56,
        email: "user3@example.com", 
        dateJoined: new Date("2025-06-20"),
        address: "Address 3 Third Ave",
        city: "Haifa",
        country: "Israel",
        zip: 3100000,
        subject: "Math"
      },
      {
        id: 30000004,
        name: "Name4",
        grade: 78,
        email: "user4@example.com",
        dateJoined: new Date("2025-05-10"), 
        address: "Address 4 Fourth Blvd",
        city: "Tel Aviv",
        country: "Israel",
        zip: 5306001,
        subject: "English"
      },
      {
        id: 30000005,
        name: "Name5",
        grade: 92,
        email: "user5@example.com",
        dateJoined: new Date("2025-04-12"),
        address: "Address 5 Fifth St", 
        city: "Beer Sheva",
        country: "Israel",
        zip: 8400000,
        subject: "Science"
      }
    ];

    this.studentsSubject.next(mockStudents);
  }

  getStudents(): Observable<Student[]> {
    return this.students$;
  }

  addStudent(student: Student): void {
    const currentStudents = this.studentsSubject.value;
    this.studentsSubject.next([...currentStudents, student]);
  }

  updateStudent(updatedStudent: Student): void {
    const currentStudents = this.studentsSubject.value;
    const index = currentStudents.findIndex(s => s.id === updatedStudent.id);
    if (index !== -1) {
      currentStudents[index] = updatedStudent;
      this.studentsSubject.next([...currentStudents]);
    }
  }

  removeStudent(id: number): void {
    const currentStudents = this.studentsSubject.value;
    const filteredStudents = currentStudents.filter(s => s.id !== id);
    this.studentsSubject.next(filteredStudents);
  }

  getNextId(): number {
    const currentStudents = this.studentsSubject.value;
    return Math.max(...currentStudents.map(s => s.id)) + 1;
  }
}