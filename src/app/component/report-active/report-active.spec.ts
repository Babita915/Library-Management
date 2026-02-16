import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportActive } from './report-active';

describe('ReportActive', () => {
  let component: ReportActive;
  let fixture: ComponentFixture<ReportActive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportActive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportActive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
