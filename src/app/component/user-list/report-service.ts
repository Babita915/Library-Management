import { Injectable } from "@angular/core";
import { environment } from "./environment";
import { HttpClient } from "@angular/common/http";



@Injectable({providedIn: 'root'})
export class ReportService {
    private api = `${environment.apiBaseUrl}/reports`;

    constructor(private http: HttpClient){}

    getOverdueLoans() {
        return this.http.get(`${this.api}/overdue`)
    }

    getMemberHistory(memberId: string) {
       return this.http.get(`${this.api}/member/${memberId}`)
    }

    getActiveLoans() {
        return this.http.get(`${this.api}/active`)
    }
}