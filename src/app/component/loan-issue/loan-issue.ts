import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormsModule } from '@angular/forms';
import { BookService } from '../user-list/book-service';
import { LoanService } from '../user-list/loan-service';
import { ToastService } from '../user-list/toast-service';
import { sharedDataService } from '../user-list/shared-data.service';
import { Router } from '@angular/router';
import { MemberService } from '../user-list/member-service';

@Component({
  selector: 'app-loan-issue',
  imports: [CommonModule, FormsModule],
  templateUrl: './loan-issue.html',
  styleUrl: './loan-issue.css',
})
export class LoanIssue {
    members: any;
  books: any[] = [];

  // Cascading filters
  classes: string[] = [];
  subjects: string[] = [];
  authors: string[] = [];
  students: any[] = [];
  grades: string[] = [];
  sections: string[] = [];

  selectedClass = '';
  selectedSubject = '';
  selectedAuthor = '';
  selectedStudent = '';
  selectedBook = '';
  dueDate = '';

  constructor(
    private memberService: MemberService,
    private bookService: BookService,
    private loanService: LoanService,
    private toast: ToastService,
    private sharedDataService: sharedDataService
  ) {
    // Load shared data
    this.classes = this.sharedDataService.getGrades();
    this.sections = this.sharedDataService.getSections();
  }

  ngOnInit(): void {
    this.loadBooks();
    this.loadMembers();
    // this.extractClasses();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe(
      b => this.books = b,
      err => this.toast.show('Failed to load books', 'error')
    );
  }

  loadMembers() {
    this.memberService.getMembers().subscribe(
      m => this.members = m,
      err => this.toast.show('Failed to load members', 'error')
    );
  }

  extractClasses() {
    const uniqueClasses = [...new Set(this.books.map(b => b.grade))].filter(c => c);
    this.classes = uniqueClasses as string[];
  }

  onClassChange(selectedClass: string) {
    this.selectedClass = selectedClass;
    this.selectedSubject = '';
    this.selectedAuthor = '';
    this.selectedBook = '';
    this.subjects = [];
    this.authors = [];

    if (selectedClass) {
      // Filter books by selected class
      // const booksInClass = this.books.filter(b => b.class === selectedClass);
      // const uniqueSubjects = [...new Set(booksInClass.map(b => b.subject))].filter(s => s);
      // this.subjects = uniqueSubjects as string[];

      // Filter students by selected class
      // this.students = this.members.filter(m => m.grade === selectedClass);

      const params: any = { page: 1, limit: 10 };

      params.grade = this.selectedClass;


      this.bookService.getBooksWithFilters(params).subscribe(
        bks => {
          this.books = bks.data;
          const booksInClass = this.books.filter(b => b.grade === selectedClass);
          const uniqueSubjects = [...new Set(booksInClass.map(b => b.subject))].filter(s => s);
          this.subjects = uniqueSubjects as string[];

          // Filter students by selected class
          // this.students = this.members.filter(m => m.grade === selectedClass);
        },
        err => this.toast.show('Failed to load books for the selected class', 'error')
      );
      let memberParams: any = { page: 1, limit: 10 };
      memberParams.grade = this.selectedClass;


      this.memberService.getMembersWithFilters(memberParams).subscribe(
        mems => {
          this.students = mems.data;
        },
        err => this.toast.show('Failed to load members for the selected class', 'error')
      );
    }
  }

  onSubjectChange(selectedSubject: string) {
    this.selectedSubject = selectedSubject;
    this.selectedAuthor = '';
    this.selectedBook = '';
    this.authors = [];

    if (this.selectedClass && selectedSubject) {
      // Filter books by class and subject
      const booksInSubject = this.books.filter(
        b => b.grade === this.selectedClass && b.subject === selectedSubject
      );
      const uniqueAuthors = [...new Set(booksInSubject.map(b => b.author))].filter(a => a);
      this.authors = uniqueAuthors as string[];
    }
  }

  onAuthorChange(selectedAuthor: string) {
    this.selectedAuthor = selectedAuthor;
    this.selectedBook = '';

    if (this.selectedClass && this.selectedSubject && selectedAuthor) {
      // Filter books by class, subject, and author
      const booksByAuthor = this.books.filter(
        b => b.grade === this.selectedClass &&
          b.subject === this.selectedSubject &&
          b.author === selectedAuthor
      );
      // The filtered books are available for selection
    }
  }

  onStudentChange(selectedStudent: string) {
    this.selectedStudent = selectedStudent;
  }

  issue() {
    if (!this.selectedStudent || !this.selectedBook || !this.dueDate) {
      this.toast.show('Please fill all fields', 'warning');
      return;
    }

    this.loanService.issueBook({
      memberId: this.selectedStudent,
      bookId: this.selectedBook,
      dueDate: this.dueDate
    }).subscribe(
      res => {
        this.toast.show('Book issued successfully', 'success');
        this.reset();
      },
      err => this.toast.show('Failed to issue book', 'error')
    );
  }

  reset() {
    this.selectedClass = '';
    this.selectedSubject = '';
    this.selectedAuthor = '';
    this.selectedStudent = '';
    this.selectedBook = '';
    this.dueDate = '';
    this.subjects = [];
    this.authors = [];
    this.students = [];
  }
}
