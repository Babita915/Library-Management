import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from './user.model';
import { environment } from './environment';


@Injectable({
  providedIn: 'root',
})
export class UserService {
    constructor(private http: HttpClient){}
  
      private baseUrl = `${environment.apiBaseUrl}/users`;

    get() {
        return this.http.get('/api/users')
    }

    getUsers() {
        return this.http.get(this.baseUrl);
    }

    getUserById(id: string) {
        return this.http.get(`/api/users/${id}`)
    }
    
    updateUser(id: number, user: any) {
        return this.http.put(`${this.baseUrl}/${id}`, user)
    }

    createUser(user: User) {
        return this.http.post(this.baseUrl, user)
    }

    deleteUser(id: string) {
       return this.http.delete(`${this.baseUrl}/${id}`)
    }

}