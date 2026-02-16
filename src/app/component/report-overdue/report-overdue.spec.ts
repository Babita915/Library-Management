import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportOverdue } from './report-overdue';

describe('ReportOverdue', () => {
  let component: ReportOverdue;
  let fixture: ComponentFixture<ReportOverdue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportOverdue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportOverdue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
