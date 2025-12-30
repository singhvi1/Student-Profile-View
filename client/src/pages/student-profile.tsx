import React from 'react';
import { 
  User, 
  MapPin, 
  CreditCard, 
  Clock, 
  Shield, 
  FileText, 
  Activity, 
  LogOut, 
  Bell, 
  Wrench, 
  Calendar, 
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

const StudentProfile = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Top Navbar */}
      <nav className="bg-indigo-600 text-white px-6 py-3 flex justify-between items-center shadow-md sticky top-0 z-50" data-testid="nav-main">
        <div className="flex items-center gap-2">
          <div className="bg-white/20 p-1.5 rounded-lg">
            <Shield size={24} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight">HMS</span>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-sm font-medium hover:text-indigo-100 transition flex items-center gap-1 cursor-pointer">
            Profile
          </button>
          <div className="flex items-center gap-3 border-l border-white/20 pl-6">
            <div className="flex flex-col items-end hidden md:flex">
              <span className="text-sm font-bold leading-none">Vikash Kumar</span>
              <span className="text-[10px] text-indigo-100">Student ID: HMS22104109</span>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-white/30 overflow-hidden bg-indigo-500 shadow-sm">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Vikash" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="ml-2 bg-white/10 hover:bg-white/20 p-2 rounded-lg transition text-white flex items-center gap-2 text-sm font-medium border border-white/10" data-testid="button-logout">
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="flex min-h-[calc(100-56px)]">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 p-4 hidden lg:block" data-testid="sidebar">
          <nav className="space-y-1">
            <NavItem icon={<User size={20} />} label="Profile" active />
            <NavItem icon={<Bell size={20} />} label="Announcements" />
            <NavItem icon={<Wrench size={20} />} label="Issues" />
            <NavItem icon={<Calendar size={20} />} label="Leave" />
            <NavItem icon={<CreditCard size={20} />} label="Payments" />
            <NavItem icon={<AlertTriangle size={20} />} label="Disciplinary Actions" />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 space-y-8 bg-slate-50/50">
          
          {/* Profile Header Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden" data-testid="card-profile-header">
            <div className="p-8 md:flex items-start gap-10">
              <div className="relative group shrink-0 mb-6 md:mb-0">
                <div className="w-40 h-40 rounded-3xl overflow-hidden border-4 border-slate-50 shadow-xl ring-1 ring-slate-200 relative">
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Vikash" 
                    alt="Student" 
                    className="w-full h-full object-cover bg-indigo-50"
                  />
                  <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-bold text-white bg-indigo-600 px-3 py-1 rounded-full">Edit Photo</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-1">
                  <h1 className="text-4xl font-black text-slate-900 tracking-tight" data-testid="text-name">Vikash Kumar</h1>
                  <p className="text-indigo-600 font-bold text-lg">vikash@example.com</p>
                  <p className="text-slate-500 font-medium">Student ID: HMS22104109</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <InfoItem label="Phone" value="9905812623" />
                  <InfoItem label="Branch" value="B.Tech CSE" />
                  <InfoItem label="Year" value="3rd Year" />
                  <InfoItem label="Room" value="A-101" />
                  <InfoItem label="Guardian" value="Rajesh Kumar" />
                  <InfoItem label="Guardian Contact" value="9876543210" />
                  <div className="col-span-2">
                    <InfoItem label="Address" value="Patna, Bihar" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions Section */}
          <section className="space-y-4">
            <div className="flex justify-between items-end">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Quick Actions</h3>
              <button className="text-sm font-bold text-indigo-600 hover:underline">View History</button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <ActionCard 
                icon={<Wrench size={24} className="text-amber-600" />} 
                title="Maintenance" 
                desc="Raise new issue" 
                color="bg-amber-50" 
                borderColor="border-amber-100"
                testid="action-maintenance"
              />
              <ActionCard 
                icon={<Calendar size={24} className="text-purple-600" />} 
                title="Leave" 
                desc="Apply new leave" 
                color="bg-purple-50" 
                borderColor="border-purple-100"
                testid="action-leave"
              />
              <ActionCard 
                icon={<CreditCard size={24} className="text-emerald-600" />} 
                title="Payments" 
                desc="Pay fees and dues" 
                color="bg-emerald-50" 
                borderColor="border-emerald-100"
                testid="action-payments"
              />
              <ActionCard 
                icon={<AlertTriangle size={24} className="text-rose-600" />} 
                title="Discipline" 
                desc="Provide justification" 
                color="bg-rose-50" 
                borderColor="border-rose-100"
                testid="action-discipline"
              />
            </div>
          </section>

          {/* Recent History Grid (Enhanced for aesthetics) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
               <h3 className="text-xl font-bold mb-4 text-slate-900 flex items-center gap-2">
                 <Activity size={20} className="text-indigo-600" />
                 Recent Activity
               </h3>
               <div className="space-y-3">
                 <HistoryItem title="Gate Pass Approved" time="5:00 PM Today" status="APPROVED" statusColor="text-emerald-600 bg-emerald-100" />
                 <HistoryItem title="Maintenance Request" time="In Progress" status="PENDING" statusColor="text-amber-600 bg-amber-100" />
                 <HistoryItem title="Mess Fee Payment" time="Transaction ID: #Tx99" status="DONE" statusColor="text-slate-500 bg-slate-100" />
               </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
               <div className="relative z-10 h-full flex flex-col justify-between">
                 <div>
                   <h3 className="text-xl font-bold mb-1">Hostel Announcement</h3>
                   <p className="text-indigo-100 text-sm">Mess menu updated for the next week.</p>
                 </div>
                 <div className="mt-8 flex items-center justify-between">
                   <div className="flex -space-x-2">
                     {[1,2,3].map(i => (
                       <div key={i} className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-indigo-400 overflow-hidden">
                         <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} alt="avatar" />
                       </div>
                     ))}
                     <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-white/20 flex items-center justify-center text-[10px] font-bold">+12</div>
                   </div>
                   <button className="bg-white text-indigo-600 px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:bg-indigo-50 transition">
                     Read More
                   </button>
                 </div>
               </div>
               {/* Decorative background shape */}
               <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active = false }) => (
  <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
    active 
      ? 'bg-indigo-50 text-indigo-600 shadow-sm border border-indigo-100' 
      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
  }`} data-testid={`nav-item-${label.toLowerCase()}`}>
    {icon}
    {label}
  </button>
);

const InfoItem = ({ label, value }) => (
  <div className="space-y-0.5">
    <p className="text-[10px] uppercase tracking-widest font-black text-slate-400">{label}</p>
    <p className="text-sm font-bold text-slate-800 leading-tight">{value}</p>
  </div>
);

const ActionCard = ({ icon, title, desc, color, borderColor, testid }) => (
  <button className={`${color} ${borderColor} border-2 p-5 rounded-[2rem] text-left transition-all hover:scale-[1.02] hover:shadow-md cursor-pointer group`} data-testid={testid}>
    <div className="bg-white p-3 rounded-2xl shadow-sm inline-block mb-4 group-hover:rotate-6 transition-transform">
      {icon}
    </div>
    <h4 className="text-lg font-black text-slate-900 leading-tight">{title}</h4>
    <p className="text-slate-500 text-xs font-medium mt-1">{desc}</p>
    <div className="mt-4 flex items-center gap-1 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
      Execute Action <ChevronRight size={12} strokeWidth={3} />
    </div>
  </button>
);

const HistoryItem = ({ title, time, status, statusColor }) => (
  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition">
    <div className="flex items-center gap-4">
      <div className="p-2.5 bg-white rounded-xl shadow-sm">
        <Clock size={18} className="text-indigo-600" />
      </div>
      <div>
        <p className="font-bold text-slate-900 text-sm leading-tight">{title}</p>
        <p className="text-[11px] text-slate-500 font-medium">{time}</p>
      </div>
    </div>
    <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-wider ${statusColor}`}>
      {status}
    </span>
  </div>
);

export default StudentProfile;
