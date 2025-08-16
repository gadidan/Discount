export interface Student {
  id: number;
  name: string;
  grade: number;
  email: string;
  dateJoined: Date;
  address: string;
  city: string;
  country: string;
  zip: number;
  subject: string;
}


export interface FilterState {
  dataFilter: string;
  selectedIds: number[];
  selectedSubjects: string[];
  monitorIds: number[];
  monitorNames: string;
  monitorPassed: boolean;
  monitorFailed: boolean;
}


export interface PageState {
  currentDataPage: number;
  selectedStudent: Student | null;
}