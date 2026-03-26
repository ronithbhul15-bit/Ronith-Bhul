export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  status: 'available' | 'borrowed' | 'reserved';
  publishedYear: number;
  coverUrl?: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  membershipType: 'standard' | 'premium';
  avatarUrl?: string;
}

export interface Transaction {
  id: string;
  bookId: string;
  memberId: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'active' | 'returned' | 'overdue';
}

export interface Payment {
  id: string;
  memberId: string;
  amount: number;
  date: string;
  reason: string;
  status: 'completed' | 'pending' | 'failed';
}

export type View = 
  | 'dashboard' 
  | 'books' 
  | 'members' 
  | 'transactions' 
  | 'request-book' 
  | 'feedback' 
  | 'pay-fine' 
  | 'library-card'
  | 'payment-history';
