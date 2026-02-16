import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BookService } from '../user-list/book-service';
import { MemberService } from '../user-list/member-service';
import { LoanService } from '../user-list/loan-service';
import { ReportService } from '../user-list/report-service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
 totalBooks = 0;
  totalMembers = 0;
  activeLoans = 0;
  overdueLoans = 0;

  constructor(private bookService: BookService, 
    private memberService: MemberService,
     private loanService: LoanService, 
     private reportService: ReportService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats() {
    this.bookService.getBooks().subscribe((list:any) => 
      { this.totalBooks = list?.meta?.total; });
    this.memberService.getMembers().subscribe((list:any) => 
      { this.totalMembers = list?.meta?.total; });
    this.loanService.getLoans().subscribe(list => 
      { this.activeLoans = list.filter(l => !l.returnedAt).length; });
    this.reportService.getOverdueLoans().subscribe((list: any) =>
       { this.overdueLoans = list.length; });
  }
  }

