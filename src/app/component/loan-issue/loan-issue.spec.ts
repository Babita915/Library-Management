import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanIssue } from './loan-issue';

describe('LoanIssue', () => {
  let component: LoanIssue;
  let fixture: ComponentFixture<LoanIssue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoanIssue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanIssue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
