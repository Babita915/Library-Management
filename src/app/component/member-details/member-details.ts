import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MemberService } from '../user-list/member-service';
import { ToastService } from '../user-list/toast-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-member-details',
  imports: [CommonModule],
  templateUrl: './member-details.html',
  styleUrl: './member-details.css',
})
export class MemberDetails {
         member: any;
  id!: string;

  constructor(private route: ActivatedRoute,
     private memberService: MemberService,
      private router: Router,
       private toast: ToastService) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    if (this.id) {
      this.memberService.getMemberById(this.id).subscribe(m => this.member = m, () => this.toast.show('Failed to load member','error'));
    }
  }

  edit() { 
    if (this.id) 
      this.router.navigate(['/members', this.id, 'edit']);
     }
  goBack() { 
    this.router.navigate(['/members']); 
  }
}
