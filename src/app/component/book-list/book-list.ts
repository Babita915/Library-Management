import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BookService } from '../user-list/book-service';
import { ToastService } from '../user-list/toast-service';
import { Router } from '@angular/router';
import { sharedDataService } from '../user-list/shared-data.service';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
   books: any[] = [];
   id!: string;

   searchQuery='';
   selectedGrade='';
   selectedSubject='';
   currentPage=1;
   pageSize=10;
   totalRecords = 10;
   totalPages = 0;
   isLoading = false;

   grades: string [] = [];
   subjects: string[] =[];

   constructor(private bookService: BookService,
    private router: Router, 
    private toast: ToastService,
    private sharedDataService: sharedDataService
   ) {
    this.grades = this.sharedDataService.getGrades();
    this.subjects = this.sharedDataService.getSubjects()
   }

   ngOnInit() {
    this.loadBooks(1);
   }
 
   loadBooks(page: number) {
    this.currentPage = page;
    this.isLoading = true;

    const params: any ={
      page, limit: this.pageSize
    };
    if(this.searchQuery) 
      params.q = this.searchQuery;
    
    if(this.selectedGrade)
      params.grade = this.selectedGrade;

    if(this.selectedSubject)
      params.subject = this.selectedSubject;

    this.bookService.getBooksWithFilters({ params }).subscribe({
      next: (response: any) => {
        this.books = response.data || response;
        this.totalRecords = response.meta?.total;
        this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error loading books', err);
        this.toast.show('Failed to load books. Please check your server', 'error');
        this.isLoading = false;
      }
    })
   }


   onSearch() {
    this.currentPage = 1;
    this.loadBooks(1)
   }

   onGradeChange() {
    this.currentPage = 1;
    this.loadBooks(1)
   }

   onSubjectChange() {
    this.currentPage = 1;
    this.loadBooks(1)
   }

   clearFilters(){
    this.searchQuery='';
    this.selectedGrade='';
    this.selectedSubject='';
    this.currentPage=1;
    this.loadBooks(1)
   }

   goToPage(page: number) {
    if(page >= 1 && page <= this.totalPages) {
      this.loadBooks(page)
    }
   }
   
   getPaginationRange() {
    const range: (number | string)[] = [];
    const showPages = 5;
    const sidePages = 2;

    if(this.totalPages <= showPages) {
      for(let i = 1; i <= this.totalPages; i++) {
        range.push(i)
      }
    } else {
      for(let i = 1; i <= sidePages; i++) {
        range.push(i);
      }

      if(this.currentPage > sidePages + 2) {
        range.push('...')
      }

      const start = Math.max(sidePages + 1, this.currentPage - 1);
      const end = Math.min(this.totalPages - showPages, this.currentPage + 1);
      for(let i = start; i <= end; i++) {
        if(!range.includes(i)){
          range.push(i)
        }
      }

      if(this.currentPage < this.totalPages - sidePages -1 ) {
        range.push('...')
      }


      for(let i = Math.max(sidePages + 1, this.totalPages - sidePages + 1);
      i <= this.totalPages; i++) {
        if(!range.includes(i))
          range.push(i)
      }
    }
    return range;
   }

   Math = Math;
   Number = Number

   
    viewBook(id: number){
    this.router.navigate(['/books', id]);
  }

  // Navigate to edit page
  editBook(id: number){
    this.router.navigate(['/books', id, 'edit']);
  }

  deleteBook(id: string) {
    if(!confirm('Are you sure you want to delete this book'))
      this.bookService.deactivateBook(id).subscribe(() => {
       this.toast.show('Delete SuccessFully', 'success')
       this.loadBooks(this.currentPage)
    })
  }

}
