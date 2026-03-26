import { useState, FormEvent, ReactNode } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  History, 
  Search, 
  Plus, 
  Bell, 
  UserCircle,
  Menu,
  X,
  ChevronRight,
  ArrowUpRight,
  BookMarked,
  Clock,
  AlertCircle,
  LogOut,
  Lock,
  User,
  MessageSquare,
  CreditCard,
  Send,
  RotateCcw,
  Trash2,
  Edit,
  UserMinus,
  IdCard,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format, isAfter, parseISO } from 'date-fns';
import { cn } from './lib/utils';
import { Book, Member, Transaction, View, Payment } from './types';
import { MOCK_BOOKS, MOCK_MEMBERS, MOCK_TRANSACTIONS, MOCK_PAYMENTS } from './mockData';

export default function App() {
  const [userRole, setUserRole] = useState<'admin' | 'student' | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);
  const [members, setMembers] = useState<Member[]>(MOCK_MEMBERS);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [payments] = useState<Payment[]>(MOCK_PAYMENTS);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const stats = {
    totalBooks: books.length,
    borrowedBooks: books.filter(b => b.status === 'borrowed').length,
    activeMembers: members.length,
    overdueItems: transactions.filter(t => t.status === 'overdue').length
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard stats={stats} transactions={transactions} books={books} members={members} payments={payments} userRole={userRole!} />;
      case 'books':
        return <BookList books={books} setBooks={setBooks} onAddClick={() => setIsAddModalOpen(true)} userRole={userRole!} />;
      case 'members':
        return <MemberList members={members} setMembers={setMembers} userRole={userRole!} />;
      case 'transactions':
        return <TransactionList transactions={transactions} books={books} members={members} />;
      case 'request-book':
        return <RequestBookView />;
      case 'feedback':
        return <FeedbackView />;
      case 'pay-fine':
        return <PayFineView />;
      case 'library-card':
        return <LibraryCardView />;
      case 'payment-history':
        return <PaymentHistoryView payments={payments} />;
      default:
        return <Dashboard stats={stats} transactions={transactions} books={books} members={members} payments={payments} userRole={userRole!} />;
    }
  };

  if (!userRole) {
    return <LoginPage onLogin={(role) => setUserRole(role)} />;
  }

  return (
    <div className="flex h-screen bg-[#fafafa] overflow-hidden text-[#09090b]">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-[#09090b] transition-all duration-300 flex flex-col z-20",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-white p-1.5 rounded-lg">
            <BookMarked className="text-black w-5 h-5" />
          </div>
          {isSidebarOpen && (
            <span className="font-bold text-lg tracking-tight text-white">LibriFlow</span>
          )}
        </div>

        <div className="flex-1 px-3 space-y-1 mt-4">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={currentView === 'dashboard'} 
            collapsed={!isSidebarOpen}
            onClick={() => setCurrentView('dashboard')}
          />
          <NavItem 
            icon={<BookOpen size={20} />} 
            label="Books" 
            active={currentView === 'books'} 
            collapsed={!isSidebarOpen}
            onClick={() => setCurrentView('books')}
          />
          {userRole === 'admin' && (
            <>
              <NavItem 
                icon={<Users size={20} />} 
                label="Members" 
                active={currentView === 'members'} 
                collapsed={!isSidebarOpen}
                onClick={() => setCurrentView('members')}
              />
              <NavItem 
                icon={<History size={20} />} 
                label="Transactions" 
                active={currentView === 'transactions'} 
                collapsed={!isSidebarOpen}
                onClick={() => setCurrentView('transactions')}
              />
            </>
          )}
          {userRole === 'student' && (
            <>
              <NavItem 
                icon={<Send size={20} />} 
                label="Request Book" 
                active={currentView === 'request-book'} 
                collapsed={!isSidebarOpen}
                onClick={() => setCurrentView('request-book')}
              />
              <NavItem 
                icon={<MessageSquare size={20} />} 
                label="Feedback" 
                active={currentView === 'feedback'} 
                collapsed={!isSidebarOpen}
                onClick={() => setCurrentView('feedback')}
              />
              <NavItem 
                icon={<DollarSign size={20} />} 
                label="Pay Fine" 
                active={currentView === 'pay-fine'} 
                collapsed={!isSidebarOpen}
                onClick={() => setCurrentView('pay-fine')}
              />
              <NavItem 
                icon={<IdCard size={20} />} 
                label="Library Card" 
                active={currentView === 'library-card'} 
                collapsed={!isSidebarOpen}
                onClick={() => setCurrentView('library-card')}
              />
              <NavItem 
                icon={<History size={20} />} 
                label="Payment History" 
                active={currentView === 'payment-history'} 
                collapsed={!isSidebarOpen}
                onClick={() => setCurrentView('payment-history')}
              />
            </>
          )}
        </div>

        <div className="p-4 border-t border-zinc-800 space-y-2">
          <button 
            onClick={() => setUserRole(null)}
            className={cn(
              "flex items-center gap-3 w-full p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-all duration-200 group",
              !isSidebarOpen && "justify-center"
            )}
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
          
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 transition-colors"
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-14 bg-white border-b border-zinc-200 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-3 text-zinc-400">
            <Search size={16} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent border-none focus:outline-none text-sm w-64 text-zinc-900 placeholder:text-zinc-400"
            />
          </div>
          <div className="flex items-center gap-5">
            <button className="text-zinc-500 hover:text-zinc-900 transition-colors relative">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-600 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-zinc-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-zinc-900 leading-none">Admin</p>
                <p className="text-[10px] text-zinc-500 mt-1">Librarian</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-500">
                <UserCircle size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Add Book Modal */}
        <AnimatePresence>
          {isAddModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-[2px]">
              <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-zinc-200"
              >
                <div className="px-6 py-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
                  <h2 className="text-sm font-bold text-zinc-900">Add New Book</h2>
                  <button onClick={() => setIsAddModalOpen(false)} className="text-zinc-400 hover:text-zinc-900 transition-colors">
                    <X size={16} />
                  </button>
                </div>
                <form className="p-6 space-y-5" onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }}>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Title</label>
                    <input type="text" className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:ring-1 focus:ring-zinc-900 outline-none text-sm transition-all" placeholder="e.g. The Great Gatsby" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Author</label>
                    <input type="text" className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:ring-1 focus:ring-zinc-900 outline-none text-sm transition-all" placeholder="e.g. F. Scott Fitzgerald" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">ISBN</label>
                      <input type="text" className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:ring-1 focus:ring-zinc-900 outline-none text-sm transition-all" placeholder="978-..." required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Category</label>
                      <select className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:ring-1 focus:ring-zinc-900 outline-none text-sm transition-all appearance-none">
                        <option>Fiction</option>
                        <option>Non-Fiction</option>
                        <option>Classic</option>
                        <option>Fantasy</option>
                        <option>Science</option>
                      </select>
                    </div>
                  </div>
                  <div className="pt-4 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setIsAddModalOpen(false)}
                      className="flex-1 px-4 py-2 border border-zinc-200 rounded-lg text-xs font-bold text-zinc-600 hover:bg-zinc-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 px-4 py-2 bg-zinc-900 text-white rounded-lg text-xs font-bold hover:bg-zinc-800 transition-colors shadow-sm"
                    >
                      Create Entry
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function LoginPage({ onLogin }: { onLogin: (role: 'admin' | 'student') => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      onLogin('admin');
    } else if (username === 'student' && password === 'student123') {
      onLogin('student');
    } else {
      setError('Invalid credentials. Try admin/admin123 or student/student123');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-white p-3 rounded-xl mb-4">
            <BookMarked className="text-black w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">LibriFlow</h1>
          <p className="text-zinc-500 text-sm mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/10 transition-all"
                placeholder="admin or student"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/10 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-3 flex items-center gap-2 text-rose-400 text-xs font-medium"
            >
              <AlertCircle size={14} />
              <span>{error}</span>
            </motion.div>
          )}

          <button 
            type="submit"
            className="w-full bg-white text-black py-2.5 rounded-xl text-sm font-bold hover:bg-zinc-100 transition-all mt-4 shadow-lg shadow-white/5"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-zinc-800">
          <div className="bg-zinc-800/50 rounded-lg p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Demo Credentials</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-zinc-400">Admin</p>
                <p className="text-xs text-zinc-200 font-mono">admin / admin123</p>
              </div>
              <div>
                <p className="text-[10px] text-zinc-400">Student</p>
                <p className="text-xs text-zinc-200 font-mono">student / student123</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function NavItem({ icon, label, active, collapsed, onClick }: { 
  icon: ReactNode, 
  label: string, 
  active: boolean, 
  collapsed: boolean,
  onClick: () => void 
}) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 w-full p-2 rounded-lg transition-all duration-200 group",
        active 
          ? "bg-zinc-800 text-white" 
          : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
      )}
    >
      <span className={cn(
        "transition-transform duration-200",
        active ? "scale-100" : "group-hover:scale-105"
      )}>
        {icon}
      </span>
      {!collapsed && <span className="text-sm font-medium">{label}</span>}
    </button>
  );
}

function Dashboard({ stats, transactions, books, members, payments, userRole }: { 
  stats: any, 
  transactions: Transaction[], 
  books: Book[], 
  members: Member[],
  payments: Payment[],
  userRole: 'admin' | 'student'
}) {
  // In a real app, we'd filter by the logged-in student's ID
  // For this demo, we'll show payments for 'm1' (Alice Johnson)
  const studentPayments = payments.filter(p => p.memberId === 'm1');

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Dashboard</h1>
          <p className="text-sm text-zinc-500 mt-1">Manage your library operations and track performance.</p>
        </div>
        {userRole === 'admin' && (
          <button className="bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800 transition-all shadow-sm flex items-center gap-2">
            <Plus size={16} />
            <span>New Entry</span>
          </button>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Books" value={stats.totalBooks} trend="+2.5%" />
        <StatCard label="Borrowed" value={stats.borrowedBooks} trend="12.1%" />
        <StatCard label="Members" value={stats.activeMembers} trend="+4" />
        <StatCard label="Overdue" value={stats.overdueItems} trend="Action required" urgent={stats.overdueItems > 0} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-zinc-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
            <h2 className="text-sm font-bold text-zinc-900">
              {userRole === 'admin' ? 'Recent Transactions' : 'Recent Payments'}
            </h2>
            <button className="text-zinc-500 text-xs font-bold hover:text-zinc-900">View All</button>
          </div>
          <div className="divide-y divide-zinc-100">
            {userRole === 'admin' ? (
              transactions.slice(0, 5).map((t) => {
                const book = books.find(b => b.id === t.bookId);
                const member = members.find(m => m.id === t.memberId);
                return (
                  <div key={t.id} className="px-6 py-4 flex items-center justify-between hover:bg-zinc-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-zinc-100 flex items-center justify-center text-zinc-400">
                        <BookMarked size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-zinc-900">{book?.title}</p>
                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">{member?.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-zinc-900">{format(parseISO(t.borrowDate), 'MMM d')}</p>
                      <span className={cn(
                        "text-[9px] uppercase font-black px-2 py-0.5 rounded",
                        t.status === 'active' ? "bg-blue-50 text-blue-600" :
                        t.status === 'returned' ? "bg-emerald-50 text-emerald-600" :
                        "bg-rose-50 text-rose-600"
                      )}>
                        {t.status}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              studentPayments.slice(0, 5).map((p) => (
                <div key={p.id} className="px-6 py-4 flex items-center justify-between hover:bg-zinc-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-zinc-100 flex items-center justify-center text-zinc-400">
                      <DollarSign size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900">{p.reason}</p>
                      <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Ref: {p.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-zinc-900">${p.amount.toFixed(2)}</p>
                    <span className={cn(
                      "text-[9px] uppercase font-black px-2 py-0.5 rounded",
                      p.status === 'completed' ? "bg-emerald-50 text-emerald-600" :
                      p.status === 'pending' ? "bg-amber-50 text-amber-600" :
                      "bg-rose-50 text-rose-600"
                    )}>
                      {p.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-zinc-200 p-5 shadow-sm">
            <h2 className="text-sm font-bold text-zinc-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2">
              {userRole === 'admin' ? (
                <>
                  <button className="p-3 rounded-lg border border-zinc-100 hover:bg-zinc-50 transition-colors flex flex-col items-center gap-2">
                    <Plus size={16} className="text-zinc-400" />
                    <span className="text-[10px] font-bold uppercase text-zinc-500 text-center">Add Book</span>
                  </button>
                  <button className="p-3 rounded-lg border border-zinc-100 hover:bg-zinc-50 transition-colors flex flex-col items-center gap-2">
                    <Users size={16} className="text-zinc-400" />
                    <span className="text-[10px] font-bold uppercase text-zinc-500 text-center">Member</span>
                  </button>
                </>
              ) : (
                <>
                  <button className="p-3 rounded-lg border border-zinc-100 hover:bg-zinc-50 transition-colors flex flex-col items-center gap-2">
                    <Send size={16} className="text-zinc-400" />
                    <span className="text-[10px] font-bold uppercase text-zinc-500 text-center">Request</span>
                  </button>
                  <button className="p-3 rounded-lg border border-zinc-100 hover:bg-zinc-50 transition-colors flex flex-col items-center gap-2">
                    <IdCard size={16} className="text-zinc-400" />
                    <span className="text-[10px] font-bold uppercase text-zinc-500 text-center">Card</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-1">System Update</h3>
              <p className="text-zinc-400 text-xs mb-4">New analytics features are now available for premium branches.</p>
              <button className="w-full bg-white text-zinc-900 py-2 rounded-lg text-xs font-bold hover:bg-zinc-100 transition-colors">
                View Release Notes
              </button>
            </div>
            <ArrowUpRight className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5 group-hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, trend, urgent }: { label: string, value: number | string, trend: string, urgent?: boolean }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-zinc-200 shadow-sm hover:border-zinc-300 transition-all">
      <div className="flex justify-between items-start mb-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{label}</p>
        <span className={cn(
          "text-[9px] font-black px-1.5 py-0.5 rounded",
          urgent ? "bg-rose-50 text-rose-600" : "bg-zinc-100 text-zinc-500"
        )}>
          {trend}
        </span>
      </div>
      <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">{value}</h3>
    </div>
  );
}

function QuickAction({ icon, label, color }: { icon: ReactNode, label: string, color: string }) {
  return (
    <button className={cn(
      "flex flex-col items-center justify-center p-4 rounded-xl transition-transform hover:scale-105 active:scale-95",
      color
    )}>
      <div className="mb-2">{icon}</div>
      <span className="text-xs font-bold">{label}</span>
    </button>
  );
}

function BookList({ books, setBooks, onAddClick, userRole }: { 
  books: Book[], 
  setBooks: any, 
  onAddClick: () => void,
  userRole: 'admin' | 'student'
}) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'borrowed' | 'reserved'>('all');

  const filteredBooks = statusFilter === 'all' 
    ? books 
    : books.filter(book => book.status === statusFilter);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Books</h1>
          <p className="text-sm text-zinc-500 mt-1">Explore and manage the library collection.</p>
        </div>
        {userRole === 'admin' && (
          <button 
            onClick={onAddClick}
            className="bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800 transition-all shadow-sm flex items-center gap-2"
          >
            <Plus size={16} />
            <span>Add Book</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 p-1 bg-zinc-100 rounded-lg w-fit">
        {(['all', 'available', 'borrowed', 'reserved'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={cn(
              "px-4 py-1.5 rounded-md text-xs font-bold transition-all capitalize",
              statusFilter === status 
                ? "bg-white text-zinc-900 shadow-sm" 
                : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Title & Author</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Category</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {filteredBooks.map((book) => (
              <tr key={book.id} className="hover:bg-zinc-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={book.coverUrl} alt={book.title} className="w-8 h-11 object-cover rounded border border-zinc-200" referrerPolicy="no-referrer" />
                    <div>
                      <p className="text-sm font-bold text-zinc-900">{book.title}</p>
                      <p className="text-[10px] text-zinc-500 font-medium">{book.author}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs text-zinc-600 font-medium">{book.category}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "text-[9px] font-black uppercase px-2 py-0.5 rounded",
                    book.status === 'available' ? "bg-emerald-50 text-emerald-600" :
                    book.status === 'borrowed' ? "bg-blue-50 text-blue-600" :
                    "bg-amber-50 text-amber-600"
                  )}>
                    {book.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {userRole === 'admin' ? (
                      <>
                        <button className="p-1.5 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-all" title="Edit Book">
                          <Edit size={14} />
                        </button>
                        <button className="p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all" title="Delete Book">
                          <Trash2 size={14} />
                        </button>
                      </>
                    ) : (
                      book.status === 'borrowed' && (
                        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 text-white rounded-lg text-[10px] font-bold hover:bg-zinc-800 transition-all shadow-sm">
                          <RotateCcw size={12} />
                          <span>Return</span>
                        </button>
                      )
                    )}
                    <button className="p-1.5 text-zinc-300 hover:text-zinc-900 transition-colors">
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MemberList({ members, setMembers, userRole }: { members: Member[], setMembers: any, userRole: 'admin' | 'student' }) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Members</h1>
          <p className="text-sm text-zinc-500 mt-1">Manage library memberships and access levels.</p>
        </div>
        {userRole === 'admin' && (
          <button className="bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800 transition-all shadow-sm flex items-center gap-2">
            <Plus size={16} />
            <span>Add Member</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member) => (
          <div key={member.id} className="bg-white p-5 rounded-xl border border-zinc-200 shadow-sm hover:border-zinc-300 transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-zinc-100 border border-zinc-200 overflow-hidden">
                <img src={member.avatarUrl} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className={cn(
                "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest",
                member.membershipType === 'premium' ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-500"
              )}>
                {member.membershipType}
              </span>
            </div>
            <h3 className="text-sm font-bold text-zinc-900">{member.name}</h3>
            <p className="text-xs text-zinc-500 mb-5">{member.email}</p>
            
            <div className="flex gap-2 mb-4">
              {userRole === 'admin' ? (
                <>
                  <button className="flex-1 py-2 bg-zinc-900 text-white rounded-lg text-[10px] font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-2">
                    <Edit size={12} />
                    <span>Update</span>
                  </button>
                  <button className="px-3 py-2 border border-zinc-200 text-rose-600 rounded-lg text-[10px] font-bold hover:bg-rose-50 transition-all flex items-center justify-center gap-2">
                    <UserMinus size={12} />
                    <span>Cancel</span>
                  </button>
                </>
              ) : (
                <button className="w-full py-2 border border-zinc-200 text-zinc-600 rounded-lg text-[10px] font-bold hover:bg-zinc-50 transition-all">
                  View Profile
                </button>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
              <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                Since {format(parseISO(member.joinDate), 'MMM yyyy')}
              </div>
              <button className="text-zinc-900 text-[10px] font-black uppercase hover:underline">Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransactionList({ transactions, books, members }: { transactions: Transaction[], books: Book[], members: Member[] }) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Transactions</h1>
      
      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Resource</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Member</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Timeline</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {transactions.map((t) => {
              const book = books.find(b => b.id === t.bookId);
              const member = members.find(m => m.id === t.memberId);
              return (
                <tr key={t.id} className="hover:bg-zinc-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-zinc-900">{book?.title}</p>
                    <p className="text-[10px] text-zinc-400 font-medium">ID: {t.bookId}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-zinc-900">{member?.name}</p>
                    <p className="text-[10px] text-zinc-400 font-medium">{member?.email}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="text-zinc-400 w-10 font-bold uppercase">Out:</span>
                        <span className="text-zinc-700 font-bold">{format(parseISO(t.borrowDate), 'MMM d, yyyy')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="text-zinc-400 w-10 font-bold uppercase">Due:</span>
                        <span className={cn(
                          "font-bold",
                          t.status === 'overdue' ? "text-rose-600" : "text-zinc-700"
                        )}>{format(parseISO(t.dueDate), 'MMM d, yyyy')}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[9px] font-black uppercase px-2 py-0.5 rounded",
                      t.status === 'active' ? "bg-blue-50 text-blue-600" :
                      t.status === 'returned' ? "bg-emerald-50 text-emerald-600" :
                      "bg-rose-50 text-rose-600"
                    )}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RequestBookView() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Request a New Book</h1>
        <p className="text-sm text-zinc-500 mt-1">Can't find what you're looking for? Let us know.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Book Title</label>
              <input type="text" className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-1 focus:ring-zinc-900 outline-none text-sm transition-all" placeholder="Enter book title" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Author Name</label>
              <input type="text" className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-1 focus:ring-zinc-900 outline-none text-sm transition-all" placeholder="Enter author name" required />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Additional Notes (Optional)</label>
            <textarea className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-1 focus:ring-zinc-900 outline-none text-sm transition-all h-32 resize-none" placeholder="Why should we add this book?"></textarea>
          </div>
          <button type="submit" className="w-full bg-zinc-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-zinc-800 transition-all shadow-lg flex items-center justify-center gap-2">
            <Send size={16} />
            <span>Submit Request</span>
          </button>
        </form>
      </div>
    </div>
  );
}

function FeedbackView() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Feedback Form</h1>
        <p className="text-sm text-zinc-500 mt-1">Help us improve your library experience.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
        <form className="space-y-6">
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Rate your experience</label>
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button key={rating} type="button" className="w-12 h-12 rounded-xl border border-zinc-100 flex items-center justify-center text-lg font-bold hover:bg-zinc-900 hover:text-white transition-all">
                  {rating}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Your Comments</label>
            <textarea className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-1 focus:ring-zinc-900 outline-none text-sm transition-all h-40 resize-none" placeholder="What's on your mind?" required></textarea>
          </div>
          <button type="submit" className="w-full bg-zinc-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-zinc-800 transition-all shadow-lg flex items-center justify-center gap-2">
            <MessageSquare size={16} />
            <span>Send Feedback</span>
          </button>
        </form>
      </div>
    </div>
  );
}

function PayFineView() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Pay Fines</h1>
        <p className="text-sm text-zinc-500 mt-1">Clear your outstanding dues to maintain active membership.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-600">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900">Late Return: The Great Gatsby</p>
                <p className="text-[10px] text-zinc-500 font-medium">Overdue by 4 days</p>
              </div>
            </div>
            <p className="text-lg font-bold text-zinc-900">$12.00</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-600">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900">Late Return: 1984</p>
                <p className="text-[10px] text-zinc-500 font-medium">Overdue by 2 days</p>
              </div>
            </div>
            <p className="text-lg font-bold text-zinc-900">$6.00</p>
          </div>
        </div>

        <div className="bg-zinc-900 text-white p-8 rounded-2xl shadow-2xl space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Total Dues</h2>
          <p className="text-4xl font-bold tracking-tight">$18.00</p>
          <div className="space-y-3 pt-4 border-t border-zinc-800">
            <button className="w-full bg-white text-zinc-900 py-3 rounded-xl text-sm font-bold hover:bg-zinc-100 transition-all flex items-center justify-center gap-2">
              <CreditCard size={16} />
              <span>Pay Now</span>
            </button>
            <p className="text-[10px] text-zinc-500 text-center">Secure payment via Stripe</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LibraryCardView() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Library Card</h1>
        <p className="text-sm text-zinc-500 mt-1">Your digital identification for library access.</p>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-zinc-200 to-zinc-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-zinc-900 text-white p-10 rounded-2xl shadow-2xl overflow-hidden aspect-[1.6/1] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <div className="bg-white p-1.5 rounded-lg w-fit">
                <BookMarked className="text-black w-6 h-6" />
              </div>
              <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase">LibriFlow Member</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Card ID</p>
              <p className="text-sm font-mono font-bold">LF-2024-8892</p>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight">Alex Johnson</h2>
              <p className="text-xs text-zinc-400">Premium Membership • Exp. Dec 2025</p>
            </div>
            <div className="bg-white p-2 rounded-lg">
              <div className="w-16 h-16 bg-zinc-100 flex items-center justify-center text-zinc-900 font-black text-xl">
                QR
              </div>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none"></div>
        </div>
      </div>

      <div className="flex gap-4">
        <button className="flex-1 py-3 border border-zinc-200 rounded-xl text-sm font-bold hover:bg-zinc-50 transition-all flex items-center justify-center gap-2">
          <ArrowUpRight size={16} />
          <span>Download PDF</span>
        </button>
        <button className="flex-1 py-3 bg-zinc-900 text-white rounded-xl text-sm font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-2">
          <Plus size={16} />
          <span>Add to Apple Wallet</span>
        </button>
      </div>
    </div>
  );
}

function PaymentHistoryView({ payments }: { payments: Payment[] }) {
  // In a real app, we'd filter by the logged-in student's ID
  // For this demo, we'll show payments for 'm1' (Alice Johnson)
  const studentPayments = payments.filter(p => p.memberId === 'm1');

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Payment History</h1>
      
      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Reason</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Date</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Amount</th>
              <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {studentPayments.map((p) => (
              <tr key={p.id} className="hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-zinc-900">{p.reason}</p>
                  <p className="text-[10px] text-zinc-400 font-medium">Ref: {p.id}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-zinc-600 font-medium">{format(parseISO(p.date), 'MMM d, yyyy')}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-zinc-900">${p.amount.toFixed(2)}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "text-[9px] font-black uppercase px-2 py-0.5 rounded",
                    p.status === 'completed' ? "bg-emerald-50 text-emerald-600" :
                    p.status === 'pending' ? "bg-amber-50 text-amber-600" :
                    "bg-rose-50 text-rose-600"
                  )}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
