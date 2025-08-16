import { Routes } from '@angular/router';
import { DataPageComponent } from './components/data-page/data-page.component';
import { AnalysisPageComponent } from './components/analysis-page/analysis-page.component';
import { MonitorPageComponent } from './components/monitor-page/monitor-page.component';


export const routes: Routes = [
  { path: '', redirectTo: '/data', pathMatch: 'full' },
  { path: 'data', component: DataPageComponent },
  { path: 'analysis', component: AnalysisPageComponent },
  { path: 'monitor', component: MonitorPageComponent },
  { path: '**', redirectTo: '/data' }
];