import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportMember } from './report-member';

describe('ReportMember', () => {
  let component: ReportMember;
  let fixture: ComponentFixture<ReportMember>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportMember]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportMember);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
