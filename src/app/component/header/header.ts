import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../user-list/auth-service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
       subNavLinks: Array<{label: string; link: string; icon?: string; tooltip: string}>= [];
       currentModule = '';
       currentId?: string;

       constructor(private auth: AuthService, private router: Router) {
        this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.updateSubNav());
       
      this.updateSubNav()
       }

       logout() {
        this.auth.logout();
        this.router.navigate(['/login'])
       }

       isAdmin() {
        return this.auth.getRole()?.toUpperCase() === 'ADMIN';
       }

       isLibrarianOrAdmin() {
        const r = this.auth.getRole()?.toUpperCase();
        return r === 'LIBRARIAN' || r === 'ADMIN';
       }

       private updateSubNav(){
        const url = this.router.url.split('?')[0];
        const segments = url.split('/').filter(Boolean);
        this.currentModule = segments[0] || '';
        this.currentId=segments[1];
        this.subNavLinks=[];

        switch(this.currentModule) {
          case 'books':
            this.subNavLinks.push({label: 'List', link:'/books', icon: '📚', tooltip: 'Browse Books'});
        this.subNavLinks.push({ label: 'Add', link: '/books/new', icon: '➕', tooltip: 'Add a new book' });
          if(this.currentId) {
            this.subNavLinks.push({label: 'Edit', link: `/books/${this.currentId}/edit`, icon: '✏️', tooltip: 'Edit member details'})
          }
          break;
          case 'users':
            if (this.isAdmin()) {
            this.subNavLinks.push({label: 'List', link: '/users', icon: '📚', tooltip: 'Browse Users'});
            this.subNavLinks.push({label: 'Add', link: '/users/new', icon: '➕', tooltip: 'Add a new user'});
            if(this.currentId) {
              this.subNavLinks.push({label: 'Edit', link: `/users/${this.currentId}/edit`, icon: '✏️', tooltip: 'Edit Member details'})
            }
          }
            break;
            case 'members':
               if (this.isLibrarianOrAdmin()) {
            this.subNavLinks.push({label: 'Add', link:'/members', icon: '📚', tooltip: 'Browse Member'});
            this.subNavLinks.push({label: 'List', link:'/members/new', icon: '📚', tooltip: 'Add new Member'});
            if(this.currentId) {
              this.subNavLinks.push({label: 'Edit', link: `/members/${this.currentId}/edit`, icon: '✏️', tooltip: 'Edit Member details'})
            }
          }

          break;
          case 'loans':
            this.subNavLinks.push({label: 'Issue', link: '/loans/issue', icon: '📤', tooltip: 'Loan Issue'});
            this.subNavLinks.push({label: 'Return', link:'/loans/return', icon: '📤', tooltip: 'Loan Return'});
          break;
          case 'reports':
            this.subNavLinks.push({label: 'OverDue', link: '/report/issue', icon: '⚠️', tooltip: 'OverDue Report'});
            this.subNavLinks.push({label: 'Active', link: '/reports/active-loan', icon: '🔎', tooltip: 'Active loans report'});
            break;
            default:
              this.subNavLinks=[];
        }


       }

}

