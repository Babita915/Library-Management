import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../user-list/auth-service';
import { ToastService } from '../user-list/toast-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
      loginForm: FormGroup;
      submitted= false;

      constructor(private fb: FormBuilder,
      private router: Router,
      private authService: AuthService,
      private toast: ToastService
      ) {
        this.loginForm = this.fb.group({
          email: new FormControl('admin@example.com', [Validators.required]),
          password: new FormControl('strongpassword123', [Validators.required, Validators.minLength(6)])
        })
      }

      get f() {
        return this.loginForm.controls;
      }

      onSubmit() {
        this.submitted = true;
        

        if(this.loginForm.invalid) {
            console.log('Form load is failed, Form invalid')
            return;
        }

        const email = this.loginForm.value.email;
        const password = this.loginForm.value.password;
        this.authService.login(email, password).subscribe({
          next: (res) => {
            if(res && res.token) {
              this.toast.show('Login Successfull', 'success');
              this.router.navigate(['/dashboard'])
            } else {
              this.toast.show('Email & Password is invalid', 'error')
            }
          },
          error: (err) => {
            this.toast.show('Server error while logging in', 'error');
             console.log('Loading API error', err)
          }
        })

}

}