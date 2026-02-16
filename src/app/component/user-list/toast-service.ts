import { Injectable } from  "@angular/core";
import { BehaviorSubject } from "rxjs";

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {id: number; type: ToastType; message: string};

@Injectable({ providedIn: 'root'}) 
export class ToastService {
    private list: ToastMessage [] = [];
    private subject = new BehaviorSubject<ToastMessage[]>([]);
    readonly toasts$ = this.subject.asObservable();
    private counter = 0;

    show(message: string, type: ToastType = 'success', timeout = 3000) {
        const toast: ToastMessage = {id: ++this.counter, message, type}
        this.list.push(toast);
        this.subject.next(this.list.slice());
        setTimeout(() => this.dismiss(toast.id), timeout)
    }
    dismiss(id: number) {
        this.list = this.list.filter(t=> t.id !== id);
        this.subject.next(this.list.slice())
    }
}