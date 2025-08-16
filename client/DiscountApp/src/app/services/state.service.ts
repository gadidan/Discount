import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { FilterState, PageState } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private filterStateSubject = new BehaviorSubject<FilterState>({
    dataFilter: '',
    selectedIds: [],
    selectedSubjects: [],
    monitorIds: [],
    monitorNames: '',
    monitorPassed: true,
    monitorFailed: true
  });

  private pageStateSubject = new BehaviorSubject<PageState>({
    currentDataPage: 1,
    selectedStudent: null
  });

  public filterState$ = this.filterStateSubject.asObservable();
  public pageState$ = this.pageStateSubject.asObservable();

  updateFilterState(updates: Partial<FilterState>): void {
    const current = this.filterStateSubject.value;
    this.filterStateSubject.next({ ...current, ...updates });
  }

  updatePageState(updates: Partial<PageState>): void {
    const current = this.pageStateSubject.value;
    this.pageStateSubject.next({ ...current, ...updates });
  }

  getFilterState(): FilterState {
    return this.filterStateSubject.value;
  }

  getPageState(): PageState {
    return this.pageStateSubject.value;
  }
}