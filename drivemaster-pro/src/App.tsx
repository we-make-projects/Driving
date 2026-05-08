import { useState, useMemo, FormEvent } from 'react';
import { 
  Menu, 
  LayoutDashboard, 
  Users, 
  History, 
  ReceiptIndianRupee, 
  Settings, 
  Search, 
  Plus, 
  MoreVertical, 
  ArrowUpRight, 
  TrendingUp, 
  LogOut,
  AlertTriangle,
  UserCheck,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  X,
  CreditCard,
  QrCode,
  Banknote,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Role = 'admin' | 'mainAdmin';

interface User {
  id: string;
  name: string;
  role: Role;
  avatar: string;
}

type Page = 'dashboard' | 'students' | 'billing' | 'audit' | 'settings' | 'transactions';

// --- Mock Data ---

const STUDENTS = [
  { id: '1', name: 'Amit Patel', status: 'LL Issued', lessons: 12, totalLessons: 15, testDate: 'Oct 24, 2023', instructor: 'Arjun Singh', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: '2', name: 'Sunita Rao', status: 'DL Pending', lessons: 15, totalLessons: 15, testDate: 'Nov 02, 2023', instructor: 'Meera K.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: '3', name: 'Rahul Sharma', status: 'Permanent License', lessons: 15, totalLessons: 15, testDate: 'Oct 12, 2023', instructor: 'Arjun Singh', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
];

const AUDIT_LOGS = [
  { id: 'L1', type: 'urgent', title: 'Suspicious Activity Detected', desc: 'Multiple failed login attempts from IP 10.20.44.112 (Delhi East Branch).', time: '2m ago' },
  { id: 'L2', type: 'notification', title: 'RTO Token Near Limit', desc: 'Regional Transport Office integration token usage has reached 92% for Bangalore Central.', time: '15m ago' },
  { id: 'L3', type: 'activity', title: 'Refund Approved', desc: 'Payment #INV-IND-8829 for Student Priya Sharma (₹35,000.00) was refunded via UPI.', user: 'MUM_ADMIN_042', time: '14:22:10' },
  { id: 'L4', type: 'activity', title: 'Discount Voucher Issued', desc: 'Festive Offer voucher \'DIWALI500\' applied to Course ID #DRV-102 (Chennai South).', user: 'CHN_SUPER_USER', time: '12:45:30' },
];

const BRANCHES = [
  { name: 'Pune Central', students: 1240, instructors: 24, revenue: '₹84,200', passRate: 92 },
  { name: 'Mumbai Andheri', students: 850, instructors: 18, revenue: '₹62,150', passRate: 78 },
  { name: 'Bangalore North', students: 420, instructors: 12, revenue: '₹31,800', passRate: 55 },
];

const GLOBAL_TRANSACTIONS = [
  { id: 'INV-001', date: 'May 05, 2026', customer: 'Suresh Raina', amount: '₹6,903.00', status: 'Paid', branch: 'Pune Central' },
  { id: 'INV-002', date: 'May 04, 2026', customer: 'Deepak Chahar', amount: '₹1,200.00', status: 'Paid', branch: 'Mumbai Andheri' },
  { id: 'INV-003', date: 'May 02, 2026', customer: 'Rishabh Pant', amount: '₹7,500.00', status: 'Pending', branch: 'Bangalore North' },
  { id: 'INV-004', date: 'May 01, 2026', customer: 'MS Dhoni', amount: '₹1,200.00', status: 'Paid', branch: 'Pune Central' },
];

// --- Components ---

const RegionalBillingAudit = () => {
  const [filter, setFilter] = useState('All Branches');
  
  const filtered = useMemo(() => {
    if (filter === 'All Branches') return GLOBAL_TRANSACTIONS;
    return GLOBAL_TRANSACTIONS.filter(t => t.branch === filter);
  }, [filter]);

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-bold text-on-surface">Regional Billing Audit</h2>
          <p className="text-on-surface-variant">Global transaction monitoring across all RTO branches.</p>
        </div>
        <div className="flex bg-surface-container rounded-xl p-1 border border-outline-variant">
          {['All Branches', 'Pune Central', 'Mumbai Andheri', 'Bangalore North'].map(b => (
            <button 
              key={b}
              onClick={() => setFilter(b)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filter === b ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
            >
              {b}
            </button>
          ))}
        </div>
      </header>

      <BillingHistoryTable transactions={filtered} showBranch={true} />
    </div>
  );
};

const BillingHistoryTable = ({ transactions, showBranch = false }: { transactions: typeof GLOBAL_TRANSACTIONS, showBranch?: boolean }) => (
  <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
    <table className="w-full text-left">
      <thead className="bg-surface-container-low text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant">
        <tr>
          <th className="px-6 py-4">Invoice ID</th>
          <th className="px-6 py-4">Date</th>
          <th className="px-6 py-4">Customer</th>
          {showBranch && <th className="px-6 py-4">Branch</th>}
          <th className="px-6 py-4 text-right">Amount</th>
          <th className="px-6 py-4 text-center">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-outline-variant text-sm">
        {transactions.map(row => (
          <tr key={row.id} className="hover:bg-surface-container-low transition-colors">
            <td className="px-6 py-4 font-mono text-xs font-bold text-primary">{row.id}</td>
            <td className="px-6 py-4 text-xs font-medium">{row.date}</td>
            <td className="px-6 py-4 font-bold">{row.customer}</td>
            {showBranch && <td className="px-6 py-4 text-xs font-bold text-on-surface-variant">{row.branch}</td>}
            <td className="px-6 py-4 text-right font-bold text-on-surface">{row.amount}</td>
            <td className="px-6 py-4 text-center">
              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${row.status === 'Paid' ? 'bg-secondary-container text-on-secondary-container' : 'bg-error-container text-on-error-container'}`}>
                {row.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const StatCard = ({ title, value, trend, icon: Icon, color = 'primary' }: any) => (
  <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg bg-${color}-container/10 text-${color}`}>
        <Icon size={24} />
      </div>
      {trend && <span className="bg-secondary-container text-on-secondary-container text-xs font-bold px-2 py-1 rounded-full">{trend}</span>}
    </div>
    <p className="text-xs font-bold text-on-surface-variant uppercase mb-1 tracking-wider">{title}</p>
    <p className="text-2xl font-bold text-on-surface">{value}</p>
  </div>
);

const SidebarLink = ({ icon: Icon, label, isActive, onClick }: any) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-4 w-full py-3 px-6 transition-all border-r-4 ${
      isActive 
        ? 'bg-secondary-container text-on-secondary-container border-primary font-bold' 
        : 'text-on-surface-variant border-transparent hover:bg-surface-container-high'
    }`}
  >
    <Icon size={20} />
    <span className="text-sm">{label}</span>
  </button>
);

// --- Pages ---

const LoginPage = ({ onLogin }: { onLogin: (u: User) => void }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === '12345') {
      onLogin({ id: '1', name: 'Arjun Kulkarni', role: 'admin', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' });
    } else if (username === 'mainAdmin' && password === '123456') {
      onLogin({ id: '2', name: 'Rajesh Kumar', role: 'mainAdmin', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' });
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-surface-container-lowest p-8 rounded-2xl shadow-xl border border-outline-variant"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary text-on-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <Navigation size={32} />
          </div>
          <h1 className="text-3xl font-bold text-primary">DriveMaster Pro</h1>
          <p className="text-on-surface-variant text-sm mt-2">Enterprise Training Management</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-on-surface-variant uppercase px-1">USERNAME</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              placeholder="e.g. admin or mainAdmin"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-on-surface-variant uppercase px-1">PASSWORD</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 px-4 bg-surface border border-outline-variant rounded-xl focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          {error && <p className="text-error text-xs font-bold text-center">{error}</p>}

          <button className="w-full h-14 bg-primary text-on-primary font-bold rounded-xl shadow-lg active:scale-95 transition-all">
            Login to Dashboard
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-outline-variant text-center">
          <p className="text-xs text-on-surface-variant">
            v2.4.0 • Regional Operations Center
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const ExecutiveDashboard = () => {
  const [selectedBranch, setSelectedBranch] = useState<any>(null);

  if (selectedBranch) {
    return (
      <div className="space-y-8">
        <button 
          onClick={() => setSelectedBranch(null)}
          className="flex items-center gap-2 text-primary font-bold hover:underline mb-4"
        >
          <Plus size={20} className="rotate-45" /> Back to Overview
        </button>
        
        <header>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-on-surface">{selectedBranch.name} - Detailed Audit</h2>
              <p className="text-on-surface-variant">Zonal audit report for branch operations and maintenance.</p>
            </div>
            <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              FY24 Audit
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="New Enrollments (Month)" value="342" trend="+15%" icon={Users} color="primary" />
          <StatCard title="Branch Revenue" value={selectedBranch.revenue} trend="+5%" icon={Banknote} color="secondary" />
          <StatCard title="Maintenance Cost" value="₹24,190" icon={Settings} color="error" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <History size={24} className="text-primary" />
              Operational Maintenance Log
            </h3>
            <div className="space-y-4">
              {[
                { vehicle: 'Toyota Glanza (MH12-AB-1234)', fuel: '142.5 L', cost: '₹14,350', status: 'Verified' },
                { vehicle: 'Maruti Swift (MH12-CD-5678)', fuel: '98.0 L', cost: '₹9,840', status: 'Audit Pending' }
              ].map((log, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-surface-container border border-outline-variant rounded-lg">
                  <div>
                    <p className="font-bold text-sm">{log.vehicle}</p>
                    <p className="text-xs text-on-surface-variant">Fuel: {log.fuel}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{log.cost}</p>
                    <p className={`text-[10px] font-bold uppercase ${log.status === 'Verified' ? 'text-secondary' : 'text-error'}`}>{log.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Staff Efficiency</h3>
            <div className="space-y-6">
              {['Arjun Singh', 'Meera K.', 'Rajesh M.'].map((name, i) => (
                <div key={name} className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span>{name}</span>
                    <span>{90 - (i * 8)}% Success Rate</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: `${90 - (i * 8)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-on-surface">Executive Dashboard</h2>
        <p className="text-on-surface-variant">Real-time metrics across all Indian RTO branches.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue (FY24)" value="₹2,84,590.00" trend="+12.4%" icon={Banknote} />
        <StatCard title="Enrollment Growth" value="8.2%" trend="Stable" icon={TrendingUp} color="secondary" />
        <StatCard title="Active Instructors" value="54" icon={UserCheck} />
        <StatCard title="Compliance Rate" value="98.5%" icon={ShieldCheck} color="secondary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-on-surface">Revenue Trends</h3>
            <div className="flex gap-2">
              <button className="text-xs font-bold px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant">6M</button>
              <button className="text-xs font-bold px-3 py-1 bg-primary text-on-primary rounded-full">FY24</button>
            </div>
          </div>
          <div className="h-64 flex items-end gap-3 px-4">
            {[40, 55, 48, 75, 85, 95].map((h, i) => (
              <div key={i} className="flex-1 group relative">
                <div 
                  className={`w-full rounded-t-lg transition-all ${i === 5 ? 'bg-primary' : 'bg-primary-container/20 group-hover:bg-primary-container/40'}`} 
                  style={{ height: `${h}%` }}
                />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-on-surface-variant transition-opacity uppercase">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-on-surface mb-6 flex items-center gap-2">
            <AlertTriangle className="text-error" size={24} />
            Compliance Alerts
          </h3>
          <div className="space-y-4">
            {AUDIT_LOGS.filter(l => l.type !== 'activity').map(log => (
              <div key={log.id} className="p-4 bg-error-container/20 border-l-4 border-error rounded-r-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-error uppercase tracking-wider">{log.title}</span>
                  <span className="text-[10px] text-on-surface-variant font-medium">{log.time}</span>
                </div>
                <p className="text-sm text-on-surface font-medium leading-snug">{log.desc}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-bold text-primary border border-primary/20 rounded-lg hover:bg-primary/5 transition-all">
            Respond to Alerts
          </button>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-outline-variant bg-surface-container-low">
          <h3 className="text-xl font-bold text-on-surface">Branch Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container-low text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Branch Location</th>
                <th className="px-6 py-4">Students</th>
                <th className="px-6 py-4">Instructors</th>
                <th className="px-6 py-4 text-right">Revenue</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {BRANCHES.map(branch => (
                <tr 
                  key={branch.name} 
                  className="hover:bg-surface-container-low transition-colors cursor-pointer group"
                  onClick={() => setSelectedBranch(branch)}
                >
                  <td className="px-6 py-4 font-bold flex items-center gap-2 text-primary group-hover:underline">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                    {branch.name}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </td>
                  <td className="px-6 py-4 text-sm">{branch.students}</td>
                  <td className="px-6 py-4 text-sm">{branch.instructors}</td>
                  <td className="px-6 py-4 text-sm font-bold text-primary text-right">{branch.revenue}</td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                      <div className="bg-secondary h-full" style={{ width: `${branch.passRate}%` }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const BranchDashboard = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 size={16} className="text-secondary" />
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">Active Branch</span>
          </div>
          <h3 className="text-4xl font-bold text-primary mb-2">Viman Nagar Training Center</h3>
          <p className="text-on-surface-variant flex items-center gap-2">
            Phoenix Road, Pune • <span className="font-bold">#PN-4110</span>
          </p>
        </div>
        <div className="mt-8 flex gap-12 overflow-x-auto">
          {[
            { label: 'Active Students', val: '142' },
            { label: 'Instructors', val: '12' },
            { label: 'Avg Rating', val: '4.9/5' }
          ].map((s, i) => (
            <div key={i} className="flex-shrink-0">
              <p className="text-xs font-bold text-outline uppercase mb-1">{s.label}</p>
              <p className="text-2xl font-bold text-on-surface">{s.val}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-primary-container text-white rounded-xl p-8 shadow-lg relative overflow-hidden group">
        <div className="relative z-10">
          <h4 className="text-sm font-bold text-on-primary-container mb-4 flex items-center gap-2 uppercase tracking-widest">
            Revenue This Month
          </h4>
          <p className="text-4xl font-bold mb-8">₹3,42,890.50</p>
          <div className="flex items-center gap-2 text-secondary-container">
            <TrendingUp size={20} />
            <span className="text-sm font-bold">+12.4% vs last month</span>
          </div>
        </div>
        <Banknote className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform" size={140} />
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold text-on-surface">Staff & Access</h3>
          <button className="bg-primary text-on-primary text-sm font-bold px-4 py-2 rounded-lg flex items-center gap-2">
            <Plus size={18} /> Add Staff
          </button>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-surface-container-low text-[10px] font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Access Level</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-sm">
              {[
                { name: 'Priya Deshmukh', email: 'priya.d@drivemaster.in', role: 'ADMIN', access: 'FULL', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=4&w=256&h=256&q=60' },
                { name: 'Rahul Joshi', email: 'r.joshi@drivemaster.in', role: 'INSTRUCTOR', access: 'VIEW', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=4&w=256&h=256&q=60' }
              ].map(emp => (
                <tr key={emp.email} className="hover:bg-surface-container-low transition-colors">
                  <td className="px-6 py-4 flex items-center gap-4">
                    <img src={emp.avatar} className="w-10 h-10 rounded-full border border-outline-variant" />
                    <div>
                      <p className="font-bold text-on-surface">{emp.name}</p>
                      <p className="text-xs text-on-surface-variant">{emp.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${emp.role === 'ADMIN' ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                      {emp.role} ACCESS
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-outline hover:text-primary"><MoreVertical size={20} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="w-full py-3 text-sm font-bold text-primary hover:bg-surface-container-low border-t border-outline-variant">
            View All 12 Employees
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-2xl font-bold text-on-surface">Service Pricing</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: 'Standard LMV Lesson', price: '₹450', adjustment: '+₹50', tag: 'Traffic Zone', type: 'positive' },
            { name: 'RTO License Assist', price: '₹1,200', adjustment: '-₹300', tag: 'Special', type: 'negative' }
          ].map(p => (
            <div key={p.name} className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm hover:border-primary transition-all group">
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-bold text-on-surface pr-4">{p.name}</h4>
                <div className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-sm font-bold">{p.price}</div>
              </div>
              <div className="flex justify-between items-center text-xs mb-6">
                <span className="text-on-surface-variant">Adjustment:</span>
                <span className={`font-bold ${p.type === 'positive' ? 'text-secondary' : 'text-error'}`}>
                  {p.adjustment} ({p.tag})
                </span>
              </div>
              <button className="w-full py-2 bg-surface-container-low text-primary text-xs font-bold rounded-lg group-hover:bg-primary group-hover:text-on-primary transition-all">
                Modify Pricing
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

const StudentTracker = () => {
  const [search, setSearch] = useState('');
  
  const filtered = useMemo(() => 
    STUDENTS.filter(s => s.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-bold text-on-surface">Student Progress Tracker</h2>
          <p className="text-on-surface-variant">Real-time status tracking for LL and DL applicants.</p>
        </div>
        <button className="bg-primary text-on-primary h-12 px-6 rounded-xl flex items-center gap-2 font-bold shadow-lg active:scale-95 transition-all">
          <Plus size={20} /> New Enrollment
        </button>
      </header>

      <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant shadow-sm">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
          <input 
            type="text" 
            placeholder="Search by name, Application No., or Aadhar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-6 h-14 bg-surface border border-outline rounded-xl focus:border-primary-container outline-none transition-all"
          />
        </div>
        <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
          {['All Applicants', 'LL Issued', 'DL Pending', 'Completed'].map((tab, i) => (
            <button key={tab} className={`px-4 py-2 rounded-full border text-xs font-bold uppercase transition-all whitespace-nowrap ${i === 0 ? 'bg-primary-container text-on-primary-container border-primary-container' : 'border-outline-variant hover:bg-surface-container-high text-on-surface-variant'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map(student => (
          <motion.div 
            layout
            key={student.id}
            className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col gap-6"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <img src={student.img} className="w-14 h-14 rounded-xl object-cover border border-outline-variant" />
                <div>
                  <h4 className="font-bold text-on-surface">{student.name}</h4>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase">
                      {student.status}
                    </span>
                  </div>
                </div>
              </div>
              <button className="text-outline hover:text-primary"><MoreVertical size={20} /></button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-outline uppercase tracking-widest">
                <span>Driving Lessons</span>
                <span>{student.lessons} / {student.totalLessons}</span>
              </div>
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary" 
                  style={{ width: `${(student.lessons / student.totalLessons) * 100}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-outline-variant">
              <div>
                <p className="text-[10px] font-bold text-outline uppercase tracking-widest mb-1">DL Test Date</p>
                <p className="text-sm font-bold text-on-surface">{student.testDate}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-outline uppercase tracking-widest mb-1">Instructor</p>
                <p className="text-sm font-bold text-on-surface">{student.instructor}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-surface-container-high text-on-surface py-3 rounded-xl text-xs font-bold hover:bg-surface-container-highest transition-all">
                Note
              </button>
              <button className="flex-[2] bg-primary-container text-on-primary-container py-3 rounded-xl text-xs font-bold active:scale-95 transition-all shadow-sm">
                Update Progress
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const BillingPage = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>(['lmv']);
  const [paymentMethod, setPaymentMethod] = useState<string>('upi');
  const [excludeGST, setExcludeGST] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  const services = [
    { id: 'lmv', name: 'LMV Driving', desc: '15-Day Pro Package', price: 6500, icon: Users },
    { id: 'rto', name: 'RTO Assistance', desc: 'LL & DL Processing', price: 1200, icon: Settings }
  ];

  const subtotal = services
    .filter(s => selectedServices.includes(s.id))
    .reduce((acc, curr) => acc + curr.price, 0);

  const discountAmount = isPromoApplied && subtotal > 0 ? 650 : 0;
  const taxable = Math.max(0, subtotal - discountAmount);
  const gst = excludeGST ? 0 : Math.round(taxable * 0.18);
  const total = taxable + gst;

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'COLLEGE10') {
      setIsPromoApplied(true);
    } else {
      alert('Invalid Promo Code');
      setIsPromoApplied(false);
    }
  };

  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-8">
          <header className="flex justify-between items-center">
            <h2 className="text-3xl font-bold text-on-surface">New Invoice</h2>
            <span className="px-4 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase">Active Session</span>
          </header>

          <section className="bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl shadow-sm space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <UserCheck className="text-primary" size={24} />
              <h3 className="text-xl font-bold tracking-tight">Customer Details</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-outline uppercase px-1">FULL NAME</label>
                <input type="text" defaultValue="Rajesh Kumar" className="w-full h-12 px-4 bg-surface border border-outline rounded-xl focus:border-primary outline-none transition-all" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-outline uppercase px-1">PHONE NUMBER</label>
                <input type="tel" defaultValue="+91 98765 43210" className="w-full h-12 px-4 bg-surface border border-outline rounded-xl focus:border-primary outline-none transition-all" />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <LayoutDashboard className="text-primary" size={24} /> Service Selection
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map(s => {
                const isSelected = selectedServices.includes(s.id);
                return (
                  <button 
                    key={s.id}
                    onClick={() => setSelectedServices(prev => prev.includes(s.id) ? prev.filter(id => id !== s.id) : [...prev, s.id])}
                    className={`p-6 bg-surface-container-lowest border-2 rounded-2xl text-left shadow-sm flex justify-between items-center relative transition-all ${isSelected ? 'border-primary' : 'border-outline-variant hover:bg-surface-container-low'}`}
                  >
                    <div className="flex gap-4">
                      <div className={`p-3 rounded-xl transition-colors ${isSelected ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface-variant'}`}>
                        <s.icon size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{s.name}</p>
                        <p className="text-xs text-on-surface-variant">{s.desc}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xl font-bold ${isSelected ? 'text-primary' : 'text-on-surface'}`}>₹{s.price.toLocaleString()}</p>
                      {isSelected && <CheckCircle2 size={20} className="text-primary ml-auto mt-1" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl shadow-sm space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <ArrowUpRight className="text-primary" size={24} /> Discounts & Promo
            </h3>
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Enter Code (COLLEGE10)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="flex-1 h-12 px-4 bg-surface border border-outline rounded-xl focus:border-primary outline-none transition-all"
              />
              <button 
                onClick={handleApplyPromo}
                className="px-8 bg-surface-container-high font-bold text-sm rounded-xl hover:bg-primary hover:text-on-primary transition-all"
              >
                Apply Code
              </button>
            </div>
            {isPromoApplied && (
              <div className="flex items-center gap-2 text-secondary font-bold text-sm bg-secondary-container/10 p-3 rounded-xl border border-secondary/20">
                <CheckCircle2 size={16} /> Promo COLLEGE10 Applied (₹650 off)
                <button onClick={() => setIsPromoApplied(false)} className="ml-auto text-outline hover:text-error"><X size={16} /></button>
              </div>
            )}
          </section>
        </div>

        <aside className="lg:w-96 space-y-8">
          <div className="bg-primary-container text-white p-8 rounded-2xl shadow-xl space-y-6 relative overflow-hidden">
            <h3 className="text-xs font-bold text-on-primary-container uppercase tracking-widest border-b border-white/20 pb-4">Payment Summary</h3>
            <div className="space-y-3 relative z-10">
              {services.filter(s => selectedServices.includes(s.id)).map(s => (
                <div key={s.id} className="flex justify-between text-sm">
                  <span>{s.name}</span>
                  <span>₹{s.price.toLocaleString()}.00</span>
                </div>
              ))}
              {selectedServices.length > 0 && (
                <>
                  {isPromoApplied && (
                    <div className="flex justify-between text-sm text-secondary-container">
                      <span>Discount (Promo)</span>
                      <span>-₹{discountAmount.toLocaleString()}.00</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-on-primary-container/70">
                    <span>GST (18%) {excludeGST && '(Excluded)'}</span>
                    <span className={excludeGST ? 'line-through opacity-50' : ''}>₹{gst.toLocaleString()}.00</span>
                  </div>
                </>
              )}
            </div>
            
            <label className="flex items-center justify-between text-xs text-on-primary-container/80 pt-4 cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors">
              <span className="flex items-center gap-2"><ShieldCheck size={14} /> Exclude 18% GST</span>
              <input 
                type="checkbox" 
                checked={excludeGST}
                onChange={(e) => setExcludeGST(e.target.checked)}
                className="rounded border-white/20 bg-transparent text-secondary focus:ring-0"
              />
            </label>

            <div className="pt-6 border-t border-white/20 flex justify-between items-end relative z-10">
              <span className="font-bold text-lg">Total Payable</span>
              <span className="text-3xl font-bold">₹{total.toLocaleString()}.00</span>
            </div>
            <Banknote className="absolute -right-12 -bottom-12 opacity-5" size={200} />
          </div>

          <div className="bg-surface-container-lowest border border-outline p-8 rounded-2xl shadow-sm space-y-6">
            <h3 className="text-xl font-bold">Payment Method</h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'cash', icon: Banknote, label: 'CASH' },
                { id: 'upi', icon: QrCode, label: 'UPI' },
                { id: 'card', icon: CreditCard, label: 'CARD' }
              ].map(m => (
                <button 
                  key={m.id} 
                  onClick={() => setPaymentMethod(m.id)}
                  className={`flex flex-col items-center justify-center py-4 rounded-xl border transition-all ${paymentMethod === m.id ? 'border-primary bg-primary-container/10 text-primary' : 'border-outline-variant hover:bg-surface-container-low text-on-surface-variant'}`}
                >
                  <m.icon size={24} />
                  <span className="text-[10px] font-bold mt-2">{m.label}</span>
                </button>
              ))}
            </div>
            <button 
              disabled={selectedServices.length === 0}
              className="w-full h-14 bg-primary text-on-primary font-bold rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale"
            >
              <ReceiptIndianRupee size={20} /> Generate Invoice
            </button>
          </div>
        </aside>
      </div>

      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-on-surface flex items-center gap-2">
          <History className="text-primary" size={24} /> Billing History
        </h3>
        <BillingHistoryTable transactions={GLOBAL_TRANSACTIONS.filter(t => t.branch === 'Pune Central')} />
      </section>
    </div>
  );
};

const SecurityAudit = () => (
  <div className="max-w-3xl mx-auto space-y-8">
    <header className="text-center md:text-left">
      <h2 className="text-3xl font-bold text-on-surface">Security Audit</h2>
      <p className="text-on-surface-variant">Real-time system integrity and activity logs for India Operations.</p>
    </header>

    <div className="space-y-4">
      {AUDIT_LOGS.map(log => (
        <div key={log.id} className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm hover:bg-surface-container-low transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${
                log.type === 'urgent' ? 'bg-error text-on-error' : 
                log.type === 'notification' ? 'bg-tertiary text-on-tertiary' : 
                'bg-secondary-container text-on-secondary-container'
              }`}>
                {log.type === 'urgent' ? <AlertTriangle size={18} /> : 
                 log.type === 'notification' ? <TrendingUp size={18} /> : 
                 <History size={18} />}
              </div>
              <div>
                <p className="font-bold text-on-surface">{log.title}</p>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">{log.time}</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-6">{log.desc}</p>
          <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
            {log.user ? (
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-outline uppercase tracking-widest">User ID:</span>
                <span className="text-[10px] font-bold font-mono bg-surface-container px-2 py-0.5 rounded uppercase">{log.user}</span>
              </div>
            ) : <div />}
            <button className="text-xs font-bold text-primary hover:underline">View Details</button>
          </div>
        </div>
      ))}
    </div>

    <button className="w-full py-4 border-2 border-dashed border-outline-variant rounded-2xl text-sm font-bold text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all">
      Load 20 older entries
    </button>
  </div>
);

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [page, setPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  const handleLogout = () => {
    setUser(null);
    setPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row relative">
      <AnimatePresence>
        {isHistoryOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHistoryOpen(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-surface-container-lowest z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <History className="text-primary" /> Recent Transactions
                </h3>
                <button 
                  onClick={() => setIsHistoryOpen(false)}
                  className="p-2 hover:bg-surface-container-high rounded-full"
                >
                  <X />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {(user.role === 'admin' 
                  ? GLOBAL_TRANSACTIONS.filter(t => t.branch === 'Pune Central') 
                  : GLOBAL_TRANSACTIONS
                ).map(t => (
                  <div key={t.id} className="p-4 bg-surface rounded-xl border border-outline-variant shadow-sm space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold font-mono text-primary">{t.id}</p>
                        <p className="font-bold text-sm">{t.customer}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${t.status === 'Paid' ? 'bg-secondary-container text-on-secondary-container' : 'bg-error-container text-on-error-container'}`}>
                        {t.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-end border-t border-dotted border-outline-variant pt-2">
                      <div>
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase">{t.branch}</p>
                        <p className="text-[10px] text-on-surface-variant">{t.date}</p>
                      </div>
                      <p className="text-lg font-bold text-on-surface">{t.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-outline-variant bg-surface-container-low">
                <button 
                  onClick={() => {
                    setIsHistoryOpen(false);
                    setPage(user.role === 'mainAdmin' ? 'transactions' : (user.role === 'admin' ? 'billing' : 'audit'));
                  }}
                  className="w-full py-3 bg-primary text-on-primary font-bold rounded-xl active:scale-[0.98] transition-transform"
                >
                  View All Activity
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Sidebar - Desktop */}
      <aside className={`hidden md:flex flex-col bg-surface-container-lowest border-r border-outline-variant transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-6 border-b border-outline-variant flex items-center gap-4 h-24 overflow-hidden">
          <div className="w-10 h-10 bg-primary rounded-xl flex-shrink-0 flex items-center justify-center text-on-primary">
            <Navigation size={24} />
          </div>
          {isSidebarOpen && <h1 className="font-bold text-xl text-primary whitespace-nowrap">DriveMaster</h1>}
        </div>

        <nav className="flex-1 mt-4">
          <SidebarLink icon={LayoutDashboard} label="Dashboard" isActive={page === 'dashboard'} onClick={() => setPage('dashboard')} />
          <SidebarLink icon={Users} label="Student Tracker" isActive={page === 'students'} onClick={() => setPage('students')} />
          
          {user.role === 'admin' ? (
            <SidebarLink icon={ReceiptIndianRupee} label="Billing & Fees" isActive={page === 'billing'} onClick={() => setPage('billing')} />
          ) : (
            <SidebarLink icon={ReceiptIndianRupee} label="Billing Audit" isActive={page === 'transactions'} onClick={() => setPage('transactions')} />
          )}

          <SidebarLink icon={History} label="Security Audit" isActive={page === 'audit'} onClick={() => setPage('audit')} />
          <SidebarLink icon={Settings} label="Settings" isActive={page === 'settings'} onClick={() => setPage('settings')} />
        </nav>

        <div className="p-6 border-t border-outline-variant">
          <div className="flex items-center gap-4 overflow-hidden">
            <img src={user.avatar} className="w-10 h-10 rounded-full border border-outline-variant flex-shrink-0" />
            {isSidebarOpen && (
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{user.name}</p>
                <p className="text-[10px] text-on-surface-variant truncate uppercase tracking-widest">{user.role}</p>
              </div>
            )}
          </div>
          <button 
            onClick={handleLogout}
            className="mt-6 flex items-center gap-2 text-error text-xs font-bold hover:opacity-80 transition-opacity"
          >
            <LogOut size={16} /> {isSidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-24 bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between px-6 md:px-12 flex-shrink-0">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:block hidden p-2 hover:bg-surface-container-high rounded-lg text-on-surface-variant"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-bold tracking-tight md:block hidden">
              {page === 'dashboard' ? (user.role === 'admin' ? 'Branch Manager' : 'Executive Dashboard') : 
               page.charAt(0).toUpperCase() + page.slice(1)}
            </h2>
            <div className="md:hidden flex items-center gap-3">
              <Navigation className="text-primary" />
              <h1 className="font-bold text-primary">DriveMaster</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsHistoryOpen(true)}
              className="p-2 hover:bg-surface-container-high rounded-full relative"
            >
              <History size={20} className="text-on-surface-variant" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full" />
            </button>
            <img src={user.avatar} className="w-10 h-10 rounded-full border border-outline-variant" />
          </div>
        </header>

        {/* Content Canvas */}
        <main className="flex-1 overflow-y-auto p-6 md:p-12 pb-32 md:pb-12 scroll-smooth">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {page === 'dashboard' && (user.role === 'admin' ? <BranchDashboard /> : <ExecutiveDashboard />)}
              {page === 'students' && <StudentTracker />}
              {page === 'billing' && user.role === 'admin' && <BillingPage />}
              {page === 'transactions' && user.role === 'mainAdmin' && <RegionalBillingAudit />}
              {page === 'audit' && <SecurityAudit />}
              {page === 'settings' && (
                <div className="flex flex-col items-center justify-center py-20 text-on-surface-variant">
                  <Settings size={64} className="mb-4 opacity-20" />
                  <p className="text-lg font-bold">System Settings</p>
                  <p className="text-sm">Configuration panel coming soon in v2.5.0</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-surface-container-lowest border-t border-outline-variant flex items-center justify-around px-4 shadow-2xl z-50">
          <button onClick={() => setPage('dashboard')} className={`flex flex-col items-center gap-1 ${page === 'dashboard' ? 'text-primary' : 'text-on-surface-variant'}`}>
            <LayoutDashboard size={20} fill={page === 'dashboard' ? 'currentColor' : 'none'} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
          </button>
          
          <button 
            onClick={() => user.role === 'admin' ? setPage('billing') : setPage('transactions')} 
            className={`flex flex-col items-center gap-1 ${(page === 'billing' || page === 'transactions') ? 'text-primary' : 'text-on-surface-variant'}`}
          >
            <ReceiptIndianRupee size={20} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Billing</span>
          </button>

          <button onClick={() => setPage('students')} className={`flex flex-col items-center gap-1 ${page === 'students' ? 'text-primary' : 'text-on-surface-variant'}`}>
            <Users size={20} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Students</span>
          </button>
          <button onClick={() => setPage('audit')} className={`flex flex-col items-center gap-1 ${page === 'audit' ? 'text-primary' : 'text-on-surface-variant'}`}>
            <History size={20} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Audit</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
