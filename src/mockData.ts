import { Book, Member, Transaction, Payment } from './types';

export const MOCK_BOOKS: Book[] = [
  { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0743273565', category: 'Classic', status: 'available', publishedYear: 1925, coverUrl: 'https://picsum.photos/seed/gatsby/200/300' },
  { id: '2', title: '1984', author: 'George Orwell', isbn: '978-0451524935', category: 'Dystopian', status: 'borrowed', publishedYear: 1949, coverUrl: 'https://picsum.photos/seed/1984/200/300' },
  { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0061120084', category: 'Fiction', status: 'available', publishedYear: 1960, coverUrl: 'https://picsum.photos/seed/mockingbird/200/300' },
  { id: '4', title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '978-0547928227', category: 'Fantasy', status: 'available', publishedYear: 1937, coverUrl: 'https://picsum.photos/seed/hobbit/200/300' },
  { id: '5', title: 'Brave New World', author: 'Aldous Huxley', isbn: '978-0060850524', category: 'Dystopian', status: 'reserved', publishedYear: 1932, coverUrl: 'https://picsum.photos/seed/brave/200/300' },
];

export const MOCK_MEMBERS: Member[] = [
  { id: 'm1', name: 'Alice Johnson', email: 'alice@example.com', joinDate: '2023-01-15', membershipType: 'premium', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
  { id: 'm2', name: 'Bob Smith', email: 'bob@example.com', joinDate: '2023-03-22', membershipType: 'standard', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
  { id: 'm3', name: 'Charlie Brown', email: 'charlie@example.com', joinDate: '2023-06-10', membershipType: 'standard', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', bookId: '2', memberId: 'm1', borrowDate: '2024-03-10', dueDate: '2024-03-24', status: 'active' },
  { id: 't2', bookId: '1', memberId: 'm2', borrowDate: '2024-02-15', dueDate: '2024-03-01', returnDate: '2024-02-28', status: 'returned' },
  { id: 't3', bookId: '5', memberId: 'm3', borrowDate: '2024-03-05', dueDate: '2024-03-19', status: 'overdue' },
];

export const MOCK_PAYMENTS: Payment[] = [
  { id: 'p1', memberId: 'm1', amount: 15.00, date: '2024-03-01', reason: 'Late Fee: The Great Gatsby', status: 'completed' },
  { id: 'p2', memberId: 'm1', amount: 5.00, date: '2024-02-10', reason: 'Membership Renewal', status: 'completed' },
  { id: 'p3', memberId: 'm2', amount: 10.00, date: '2024-03-15', reason: 'Late Fee: 1984', status: 'pending' },
];
