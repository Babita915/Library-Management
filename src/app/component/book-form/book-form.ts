import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../user-list/book-service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from '../user-list/toast-service';
import { sharedDataService } from '../user-list/shared-data.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-book-form',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm {
    bookForm: FormGroup;
    nextId: any[] =[];
    bookList: any[] = [];
    id!: string;
    languages: string[] = [];
    bookStatus: string[] =[];
    submitted = false;
    
    constructor(private bookService: BookService,
      private router: Router,
      private fb: FormBuilder,
      private route: ActivatedRoute,
      private toast: ToastService,
      private sharedDataService: sharedDataService
    ) {
      this.bookForm = this.fb.group({
        title: ['', Validators.required],
        author: ['', Validators.required],
        isbn: ['', [Validators.required, Validators.pattern(/^[0-9-]{10,17}$/)]],
        category: ['', Validators.required],
        subject: ['', Validators.required],
        publisher: ['', Validators.required],
        cover: ['', Validators.required],
        description: ['', Validators.required], 
        class: ['', Validators.required],
        copies: ['', [Validators.required, Validators.min(1)]],
        available: ['', [Validators.required, Validators.min(0)]],
        year: ['', Validators.required],
        language: ['English', Validators.required],
        status: ['Available', Validators.required],
        price: ['', [Validators.required, Validators.min(1)]],
        created_at: [new Date().toISOString().split('T')[0]],
        updated_at: [new Date().toISOString().split('T')[0]]
      })

      this.languages = this.sharedDataService.getLanguages();
      this.bookStatus = this.sharedDataService.getBookStatuses();
    }

    ngOnInit() {
      const id = this.route.snapshot.paramMap.get('id');

      if(id) {
        this.id = id;
        this.bookService.getBookById(id).subscribe(b => {
          this.bookForm.patchValue({
          title: b.title, 
          author: b.author, 
          isbn: b.isbn,
          category: b.category, 
          subject: b['subject'],
          publisher: b['publisher'],
          copies: b.copies, 
          available: b['available'],
          year: b['year'],
          language: b['language'],
          status: b['status'],
          price: b['price'],
          cover: b['cover'],
          description: b['description'],
          class: b['class'],
          created_at: b['created_at'],
          updated_at: new Date().toISOString().split('T')[0]
          })
        })
      }
    }


    get f() { return this.bookForm.controls; }


      onSubmit() {

        this.submitted = true;
    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      this.toast.show('Please fix validation errors', 'warning');
      return;
    }

    if (this.bookForm.valid) {
      const newBook: any = {
        id: this.id || this.nextId.length+1,
        title: this.bookForm.value.title,
        author: this.bookForm.value.author,
        isbn: this.bookForm.value.isbn,
        category: this.bookForm.value.category,
        subject: this.bookForm.value.subject,
        publisher: this.bookForm.value.publisher,
        cover: this.bookForm.value.cover,
        description: this.bookForm.value.description,
        class: this.bookForm.value.class,
        copies: this.bookForm.value.copies,
        available: this.bookForm.value.available,
        year: this.bookForm.value.year,
        language: this.bookForm.value.language,
        status: this.bookForm.value.status,
        price: this.bookForm.value.price,
        created_at: this.bookForm.value.created_at,
        updated_at: new Date().toISOString().split('T')[0]
      }

     
    if(this.id) {
      this.bookService.updateBook(this.id, newBook).subscribe((book: any) => {
         this.toast.show('Book updated successfully', 'success');
         this.router.navigate(['/books']);
      }, (err) => { this.toast.show('Failed to update book', 'error'); });
    }  else {
      this.bookService.createBook(newBook).subscribe((book: any) => {
        this.toast.show('Book created successfully', 'success');
        this.router.navigate(['/books']);
      }, (err) => { this.toast.show('Failed to create book', 'error'); });
    }
  } else {
    console.log('Please fill all fields')
  }
}
  }
