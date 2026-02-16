import { Component } from '@angular/core';
import { MemberService } from '../user-list/member-service';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from '../user-list/toast-service';
import { CommonModule } from '@angular/common';
import { sharedDataService } from '../user-list/shared-data.service';

@Component({
  selector: 'app-member-form',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './member-form.html',
  styleUrl: './member-form.css',
})
export class MemberForm {
   memberForm: FormGroup;
   id?: string;
   submitted =false;
  grades: string[];
  sections: string[];

   constructor(private memberSerive: MemberService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private toast: ToastService,
    private sharedDataService: sharedDataService
   ) {
    this.memberForm = this.fb.group({
      firstName: ['', [Validators.required]],
      middleName: [''],
      lastName: ['', Validators.required],
      studentId: ['', Validators.required],
      grade: ['', Validators.required],
      section: ['', Validators.required],
      dob: ['', Validators.required],
      address1: ['', Validators.required],
      address2: [''],
      state: ['', Validators.required],
      city: ['', Validators.required],
      code: ['', [Validators.required, Validators.pattern(/^\d{5,6}$/)]],
      country: ['', Validators.required],
      active: [true]

    });

    this.grades = this.sharedDataService.getGrades();
    this.sections = this.sharedDataService.getSections();
   }

   ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if(id) {
       this.id = id;
       this.memberSerive.getMemberById(id).subscribe(m => this.memberForm.patchValue(m),
      () => this.toast.show('Failed to load member', 'error'))
    }
   }

   get f(): { [key: string] : AbstractControl} {
    return this.memberForm.controls;
   }

   onSubmit() {
    this.submitted = true;
   
    if(this.memberForm.invalid) {
      this.toast.show('Please fix form errors', 'warning');
      return;
    }

    const payload = this.memberForm.value;

    if(this.id) {
      this.memberSerive.updateMember(this.id, payload).subscribe(() => {
        this.toast.show('Member updated', 'success')
        this.router.navigate(['/members'])
      },
      () => this.toast.show('Failed to update member', 'error')
    );
   } else {
    this.memberSerive.createMember(payload).subscribe(() => {
      this.toast.show('Member created', 'success');
      this.router.navigate(['/members']);
    },
  () => this.toast.show('Failed to create member', 'error'))
   }
}
  
cancel() {
  this.router.navigate(['/member'])
}
}
