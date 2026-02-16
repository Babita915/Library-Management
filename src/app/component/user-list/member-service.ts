import { Injectable } from "@angular/core";
import { environment } from "./environment";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Member } from "./user.model";
import { Observable } from "rxjs";


@Injectable({providedIn: 'root'})
export class MemberService {
    private api = `${environment.apiBaseUrl}/members`;

    constructor(private http: HttpClient){};

    getMembers() {
        return this.http.get(this.api)
    }

    getMemberById(id: string) {
        return this.http.get(`${this.api}/${id}`)
    }

    getMembersWithFilters(params: any): Observable<any>{ 
        let httpParams = new HttpParams();

        if(params.q) {
            httpParams = httpParams.set('q', params.q)
        }

        if(params.grade) {
            httpParams = httpParams.set('grade', params.grade)
        }

        if(params.section) {
            httpParams = httpParams.set('section', params.section)
        }

        if(params.page) {
            httpParams = httpParams.set('page', params.page)
        }

        if(params.limit) {
            httpParams = httpParams.set('limit', params.limit)
        }

        return this.http.get<any>(this.api, {params: httpParams})
    }

    createMember(member: Member) {
      return  this.http.post(this.api, member)
    }

    updateMember(id: string, member: Member): Observable<Member> {
        return this.http.put<Member>(`${this.api}/${id}`, member)
    }

    deactivateMember(id: string) {
        return this.http.delete(`${this.api}/${id}`)
    }
}