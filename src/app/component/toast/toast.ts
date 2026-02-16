import { Component } from '@angular/core';
import { ToastMessage, ToastService } from '../user-list/toast-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
 messages: ToastMessage[] = [];
  constructor(private toast: ToastService) {
    this.toast.toasts$.subscribe(list => this.messages = list);
  }
  dismiss(id: number) { this.toast.dismiss(id); }
}
