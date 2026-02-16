import { Routes } from '@angular/router';
import { UserList } from './component/user-list/user-list';
import { UserForm } from './component/user-form/user-form';
import { LoanIssue } from './component/loan-issue/loan-issue';
import { LoanReturn } from './component/loan-return/loan-return';
import { Login } from './component/login/login';
import { Dashboard } from './component/dashboard/dashboard';
import { BookList } from './component/book-list/book-list';
import { BookForm } from './component/book-form/book-form';
import { BookDetails } from './component/book-details/book-details';
import { MemberList } from './component/member-list/member-list';
import { AuthGuardService } from './component/user-list/authGuard-service';
import { MemberForm } from './component/member-form/member-form';
import { MemberDetails } from './component/member-details/member-details';
import { RoleGuardService } from './component/user-list/role-guard-service';
import { ReportOverdue } from './component/report-overdue/report-overdue';
import { ReportMember } from './component/report-member/report-member';
import { ReportActive } from './component/report-active/report-active';

export const routes: Routes = [
     { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [AuthGuardService] },
  { path: 'books', component: BookList, canActivate: [AuthGuardService] },
  { path: 'books/new', component: BookForm, canActivate: [AuthGuardService] },
  { path: 'books/:id', component: BookDetails, canActivate: [AuthGuardService] },
  { path: 'books/:id/edit', component: BookForm, canActivate: [AuthGuardService] },
  { path: 'members', component: MemberList, canActivate: [AuthGuardService, RoleGuardService], data: { roles: ['LIBRARIAN', 'ADMIN'] } },
  { path: 'members/new', component: MemberForm, canActivate: [AuthGuardService, RoleGuardService], data: { roles: ['LIBRARIAN', 'ADMIN'] } },
  { path: 'members/:id/edit', component: MemberForm, canActivate: [AuthGuardService, RoleGuardService], data: { roles: ['LIBRARIAN', 'ADMIN'] } },
  { path: 'members/:id', component: MemberDetails, canActivate: [AuthGuardService, RoleGuardService], data: { roles: ['LIBRARIAN', 'ADMIN'] } },
  { path: 'users', component: UserList, canActivate: [AuthGuardService, RoleGuardService], data: { roles: ['ADMIN'] } },
  { path: 'users/new', component: UserList, canActivate: [AuthGuardService, RoleGuardService], data: { roles: ['ADMIN'] } },
  { path: 'users/:id/edit', component: UserForm, canActivate: [AuthGuardService, RoleGuardService], data: { roles: ['ADMIN'] } },
  { path: 'loans/issue', component: LoanIssue, canActivate: [AuthGuardService] },
  { path: 'loans/return', component: LoanReturn, canActivate: [AuthGuardService] },
  { path: 'reports/overdue', component: ReportOverdue, canActivate: [AuthGuardService] },
  { path: 'reports/member/:memberId', component: ReportMember, canActivate: [AuthGuardService] },
  { path: 'reports/active-loans', component: ReportActive, canActivate: [AuthGuardService] },
    { path: 'users/add', component: UserForm, canActivate: [AuthGuardService] },
  { path: '**', redirectTo: '/login' },
    
];
