import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LoanService } from '../user-list/loan-service';
import { ToastService } from '../user-list/toast-service';
import { BookService } from '../user-list/book-service';
import { MemberService } from '../user-list/member-service';
import { catchError, forkJoin, of } from 'rxjs';

@Component({
  selector: 'app-loan-return',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './loan-return.html',
  styleUrl: './loan-return.css',
})
export class LoanReturn {
  loans: any [] =[];
  currentLoans: any [] = [];
  loanHistory: any[] =[];

  searchQuery ='';
  showOnlyOverdue = false;
  isLoading = false;
  
  private bookCache: Record<string, any>={};
  private memberCache: Record<string, any>={};

  private defaultFinePerDay = 10;

  @Input() finePerDay?: number;

  get fineRate(): number{
    return typeof this.finePerDay === 'number' ? 
    this.finePerDay : this.defaultFinePerDay;
  }

  constructor(
    private laonService: LoanService,
    private toast: ToastService,
    private bookService: BookService,
    private memberService: MemberService
  ) {}

  ngOnInit() {
    this.loanAllLoans();
  }
  
  loanAllLoans() {
    this.isLoading = true;
    this.laonService.getLoans().subscribe({
      next: (all: any[]) => {
        const now = new Date();
        this.loans = all.map(l => ({
          ...l,
          issuedAtFormatted: this.formatDate(l.issuedAt),
          dueDateFormatted: this.formatDate(l.dueDate),
          returnedAtFormatted: l.returnedAt ? this.formatDate(l.returnedAt) : null,
          isOverdue: !l.returnedAt && l.dueDate ? new Date(l.dueDate) < now : false
        }));

        const bookIds = Array.from(new Set(this.loans.map(l => l.bookId).filter(Boolean)));
        const memberIds = Array.from(new Set(this.loans.map(l => l.memberId).filter(Boolean)));

        this.populateDetails(bookIds, memberIds).then(() => {
          this.enrichLoans();
          this.currentLoans = this.loans.filter(l => l.status !== 'RETURNED');
          this.loanHistory = this.loans.filter(l => l.status === 'RETURNED');
          this.isLoading = false;
        }).catch(() => {
          this.currentLoans = this.loans.filter(l => l.status !== 'RETURNED');
          this.loanHistory = this.loans.filter(l => l.stauts === 'RETURNED');
          this.isLoading = false;
        })
      },
      error: () => {
        this.isLoading = false;
        this.toast.show('Failed to load loans', 'error')
      }
    })
  }

  returnLoan(loanId: string) {
    if(!confirm('Confirm return of this book?')) return;
    this.laonService.returnBook(loanId).subscribe({
      next: (res: any) => {
        this.toast.show(res && res.fine ? `Returned - Fine: ${res.fine}` : 'Returned', 'success')
        this.loanAllLoans();
      },
      error: () => this.toast.show('Failed to return book', 'error')
    })
  }

  matchesSearch(item: any): boolean {
    const q = this.searchQuery.trim().toLowerCase();
    if(!q) return true;
    return (String(item.bookId || '').toLowerCase().includes(q) ||
    String(item.memberId || '').toLowerCase().includes(q)
  )
  }

  toggleOverdue() {
    this.showOnlyOverdue = !this.showOnlyOverdue;
  }

  formatDate(date? :string) {
    if(!date) return '';
    try {
      return new Date(date).toLocaleDateString();
    } catch{
      return date;
    }
  }

  private populateDetails(bookIds: string[], memberIds: string[]): Promise<void> {
    const bookFetches = bookIds.filter(id => !this.bookCache[id]).map(id => 
      this.bookService.getBookById(id).pipe(catchError(() => of(null) ))
    );

    const memberFetches = memberIds.filter(id => !this.memberCache[id]).map(id => 
      this.memberService.getMemberById(id).pipe(catchError(() => of(null)))
    )

    return new Promise((resolve) => {
      const afterBooks = () => {
        if(memberFetches.length === 0) return resolve();
        forkJoin(memberFetches).subscribe((members: any[]) => {
          members.forEach(m => { if (m && m.id) this.memberCache[m.id] = m;})
            resolve();
        }, () => resolve())
      };

      if(bookFetches.length === 0) {
        afterBooks();
      } else {
        forkJoin(bookFetches).subscribe((books: any[]) => {
          books.forEach(b => {if (b && b.id) this.bookCache[b.id] = b;})
            afterBooks();
        }, () => afterBooks());
      }
    })
  }

  private enrichLoans() {
    const now = new Date();
    const msPerDay = 24 * 60 * 60 * 1000;
    this.loans = this.loans.map(l => {
      const book = this.bookCache[l.bookId];
      const member = this.memberCache[l.memberId];
      const memberName = member?.fullName || member?. name ||
      (member?.firstName && member?.lastName ?
        `${member.firstName} ${member.lastName}` : l.memberId
      );
      const memberClass=member?.grade || member?.class || member?.section || '';
      const due = l.dueDate ? new Date(l.dueDate) : null;
      const overdueDays = (!l.returnedAt && due && due < now) ?
      Math.ceil((now.getTime() - due.getTime()) / msPerDay) : 0;
      const computedFine = overdueDays > 0? overdueDays * this.fineRate : 0;
      return {
        ...l,
        bookTitle: book?.title || l.bookId,
        memberName,
        memberClass,
        overdueDays,
        computedFine
      }
    })
  }

  getOverdueDays(loan: any) {
    return loan?.overdueDays || 0;
  }

  getComputedFine(loan: any) {
    return loan?.computedFine || 0;
  }
  
}
