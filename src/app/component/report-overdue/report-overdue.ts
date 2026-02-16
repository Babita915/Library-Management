import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReportService } from '../user-list/report-service';

@Component({
  selector: 'app-report-overdue',
  imports: [CommonModule],
  templateUrl: './report-overdue.html',
  styleUrl: './report-overdue.css',
})
export class ReportOverdue {
    dueDate: any;
    constructor(private reportService: ReportService){}

      ngOnInit() {
        this.reportService.getOverdueLoans().subscribe(
          l => this.dueDate = l
        )
      }
    
}