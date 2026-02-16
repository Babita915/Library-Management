import { Component } from '@angular/core';
import { UserService } from './user-service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  users: any[] = [];

  constructor(private userService: UserService,
     private router: Router) {}

     ngOnInit() {
      this.loadUser();
     }

     loadUser() {
      this.userService.getUsers().subscribe((data: any) => {
        this.users = data;
      })
     }

     deleteUser(id: string) {
      this.userService.deleteUser(id).subscribe(() => this.loadUser())
     }
}
