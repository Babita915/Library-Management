import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReportService } from '../user-list/report-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-report-member',
  imports: [CommonModule],
  templateUrl: './report-member.html',
  styleUrl: './report-member.css',
})
export class ReportMember {
     history: any;
     memberId: any;

     constructor(private reportService: ReportService,
      private route: ActivatedRoute
     ){} 

     ngOnInit() {
  this.memberId = this.route.snapshot.params['memberId'];   // FIX

  if (this.memberId) {
    this.reportService.getMemberHistory(this.memberId)
      .subscribe(h => this.history = h);
  }
}
}
