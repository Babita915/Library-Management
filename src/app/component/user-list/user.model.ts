export interface Book {
  [x: string]: any;
    id: string;
    title: string;
    author: string;
    category: number;
    copies: number;
  isbn?: string;
}
export interface User {
  id?: number;   // optional because new users may not have an id yet
  name: string;
  email: string;
  role: string;
}

export interface Member {
  id?: string;
  fullName: string;
  email: string;
  phone?: string;
  active?: boolean;
}

export interface Loan {
  id?: string;
  bookId: string;
  memberId: string;
  issuedAt: string;
  dueDate: string;
  returnedAt?: string | null;
  fine?: number;
}