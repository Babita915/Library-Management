import { Injectable } from "@angular/core";
import { environment } from "./environment";
import { HttpClient, HttpParams } from "@angular/common/http";
import { catchError, Observable, throwError } from "rxjs";
import { Book } from "./user.model";



@Injectable({
    providedIn: 'root',
})

export class BookService {

    private baseUrl = `${environment.apiBaseUrl}/books`;
     constructor(private http: HttpClient) {}

    getBooks(filters?: any): Observable<Book[]> {
       const params = new HttpParams({fromObject: filters || {}});
       return this.http.get<Book[]>(this.baseUrl, {params}).pipe(
        catchError(err => {
            console.error('Failed to fetch books', err);
            return throwError(() => err);
        })
       )
    }

   getBooksWithFilters(params: any): Observable<any> {
    let httpParams = new HttpParams();
    for (const key in params) {
      if (params[key]) {
        httpParams = httpParams.set(key, String(params[key]));
      }
    }
    return this.http.get<any>(this.baseUrl, { params: httpParams }).pipe(
      catchError(err => {
        console.error('Failed to fetch books with filters', err);
        return throwError(() => err);
      })
    );
  }


    getBookById(id: string): Observable<Book> {
        return this.http.get<Book>(`${this.baseUrl}/${id}`)
    }

    createBook(book: Book): Observable<Book> {
        return this.http.post<Book>(this.baseUrl, book)
    }

    updateBook(id: string, book: Book) {
        return this.http.put(`${this.baseUrl}/${id}`, book)
    }

    deactivateBook(id: string){
        return this.http.delete(`${this.baseUrl}/${id}`)
    }
}