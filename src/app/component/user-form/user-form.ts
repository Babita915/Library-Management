import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../user-list/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-form',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  userForm: FormGroup;
  route: any;
  id: any;
  toast: any;
  submitted = false;
  
  constructor(private userService: UserService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required]], 
      email: ['', [Validators.required]],
      password: ['', [Validators.required]],
      role: ['', [Validators.required]],
      cellNumber: ['', [Validators.required]],
      marriedStatus: ['', [Validators.required]],
      createAt: ['', [Validators.required]],
      updateAt: ['', [Validators.required]],
    })
  }

  ngOnInit() {
     const id = this.route.snapshot.paramsMap.get('id');

     if(id) {
      this.id = id;
      this.userService.getUserById(id).subscribe((user: any) => {
        this.userForm.patchValue({
          name: user.name,
          email: user.email,
          password: user.password,
          role: user.role,
          cellNumber: user.cellNumber,
          createAt: user.createAt,
          updateAt: user.updateAt,
          marriedStatus: user.marriedStatus
        });
      },
      () => {
        this.toast.show('Failed to fetch user details', 'errors')
      }
    );
     }
  }
  get f() {
    return this.userForm.controls;
  }

   addUser() {
    this.submitted = true;
    if(this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.toast.show('Please fix validation errors', 'warning')
      return;
    }

    const userData = {
      name: this.userForm.value.name,
      email: this.userForm.value.email,
      password: this.userForm.value.password,
      cellNumber: this.userForm.value.cellNumber,
      role: this.userForm.value.role,
      createAt: this.userForm.value.createAt,
      updateAt: this.userForm.value.updateAt,
      marriedStatus: this.userForm.value.marriedStatus
    }

    if(this.id) {
      this.userService.updateUser(+this.id, userData).subscribe(() => {
        this.toast.show('User updated successfully', 'success');
        this.router.navigate(['/users'])
      },
    () => {
      this.toast.show('Failed to update user', 'error')
    }) 
    } else {
      this.userService.createUser(userData).subscribe(() => {
        this.toast.show('User created successfully', 'success');
        this.router.navigate(['/users'])
      },
    () => {
      this.toast.show('Failded to create user', 'error')
    })
    }


  }





}
