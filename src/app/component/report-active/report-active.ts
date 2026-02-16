import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReportService } from '../user-list/report-service';

@Component({
  selector: 'app-report-active',
  imports: [CommonModule],
  templateUrl: './report-active.html',
  styleUrl: './report-active.css',
})
export class ReportActive {
    active: any;
    constructor(private reportService: ReportService){}

    ngOnInit() {
      this.reportService.getActiveLoans().subscribe(
        l => this.active = l
      )
    }
}
