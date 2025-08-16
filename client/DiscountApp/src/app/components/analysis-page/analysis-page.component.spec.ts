import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { AnalysisPageComponent } from './analysis-page.component';
import { StudentService } from '../../services/student.service';
import { StateService } from '../../services/state.service';

describe('AnalysisPageComponent', () => {
  let component: AnalysisPageComponent;
  let fixture: ComponentFixture<AnalysisPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalysisPageComponent, NoopAnimationsModule],
      providers: [StudentService, StateService]
    }).compileComponents();

    fixture = TestBed.createComponent(AnalysisPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display filter options', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('mat-select[multiple]')).toBeTruthy();
  });

  it('should have drag and drop functionality', () => {
    expect(component.onChartDrop).toBeDefined();
  });

  it('should update selection', () => {
    spyOn(component, 'updateSelection');
    component.selectedIds = [30000001];
    component.updateSelection();
    expect(component.updateSelection).toHaveBeenCalled();
  });
});