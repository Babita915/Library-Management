import { Injectable } from "@angular/core";
import { environment } from "./environment";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Loan } from "./user.model";


@Injectable({providedIn: 'root'}) 
export class LoanService {
    private api = `${environment.apiBaseUrl}/loan`;

    constructor(private http: HttpClient){};

    getLoans(filter?: any): Observable<Loan[]> {
      const params = new HttpParams({fromObject: filter || {} })
       return this.http.get<Loan[]>(this.api, {params})
      
    }

    issueBook(data: {memberId: string; bookId: string; dueDate: string}): Observable<Loan> {
        return this.http.post<Loan>(`${this.api}/issue`, data)
    }

    returnBook(loanId: string): Observable<{fine?: number; returnedAt: string}> {
         return this.http.post<{fine?: number; returnedAt: string}> 
         (`${this.api}/${loanId}/return`, {})
    } 

    }
