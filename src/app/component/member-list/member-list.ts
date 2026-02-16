import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MemberService } from '../user-list/member-service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { sharedDataService } from '../user-list/shared-data.service';
import { ToastService } from '../user-list/toast-service';

@Component({
  selector: 'app-member-list',
  imports: [CommonModule, RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './member-list.html',
  styleUrl: './member-list.css',
})
export class MemberList {

  members: any[] = [];
  nextId: any[] = [];
  id!: string;
   

  searchQuery = '';
  selectedGrade = '';
  selectedSection = '';
  currentPage = 1;
  pageSize = 10;
  totalRecords = 0;
  totalPages = 0;

  grades: string [] = [];
  sections: string [] = [];

  isLoading = false;

  Math = Math;
  Number = Number;

  constructor(private router: Router, 
    private memberService: MemberService,
    private toast: ToastService,
    private sharedDataService: sharedDataService
  ) {
    this.grades = this.sharedDataService.getGrades();
    this.sections = this.sharedDataService.getSections();
  }

  ngOnInit() {
    this.laodMembers();
  }

  laodMembers(page: number = 1) {
     this.isLoading = true;
     this.currentPage = page;

     const params: any = {
      page: page,
      limit: this.pageSize
     };

     if(this.searchQuery.trim()) {
      params.q = this.searchQuery.trim();
     }

     if(this.selectedGrade) {
      params.grade = this.selectedGrade;
     }

     if(this.selectedSection) {
      params.section = this.selectedSection;
     }

     this.memberService.getMembersWithFilters(params).subscribe((response: any) => {
       this.members = response.data  || response;
       this.totalRecords = response?.meta?.total;
       this.totalPages = Math.ceil(this.totalRecords / this.pageSize)
       this.isLoading = false;
     },
     (err: any) => {
      this.toast.show('Failed to laod members', 'error');
      this.isLoading = false;
     }
    )
  }

  onSearch() {
    this.currentPage = 1;
    this.laodMembers(1)
  }

  onGradeChange(grade: string) {
    this.selectedGrade = grade;
    this.currentPage = 1;
    this.laodMembers(1)
  }

  onSectionChange(section: string) {
    this.selectedSection = section;
    this.currentPage = 1;
    this.laodMembers(1)
  }

  clearFilters() {
    this.searchQuery = '';
    this.selectedGrade = '';
    this.selectedSection = '';
    this.currentPage = 1;
    this.laodMembers(1);
  }

  goToPage(page: number) {
     if(page >= 1 && page <= this.totalPages) {
      this.laodMembers(page)
     }
  }

  deleteMember(id: string) {
    if(!confirm('Are you sure you want to delete this member?')) {
      return;}
      this.memberService.deactivateMember(id).subscribe(() => {
        this.toast.show('Member deleted', 'success')
        this.laodMembers(this.currentPage);
      }, () => this.toast.show('Failed to delete member', 'error'))
    
  }

  viewMember(id: string) {
    this.router.navigate(['/members', id])
  }

  editMember(id: string) {
    this.router.navigate(['/member', id, 'edit'])
  }

  getPaginationRange() {
    const delta = 2;
    const range: (number| string)[] = [];
    const rangeWithDots: (number| string) [] = [];

    for(let i = this.Math.max(2, this.currentPage - delta);
    i <= Math.min(this.totalPages - 1, this.currentPage + delta); i++ 
  ) {
    range.push(i);
  }

  if(this.currentPage - delta > 2) {
    rangeWithDots.push(1, '...');
  } else {
    rangeWithDots.push(1)
  }

  rangeWithDots.push(...range)

  if(this.currentPage + delta < this.totalPages - 1) {
    rangeWithDots.push('...', this.totalPages);
  } else if (this.totalPages > 1) {
      rangeWithDots.push(this.totalPages)
  }

  return rangeWithDots;
  }
 
}
