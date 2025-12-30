import React from 'react';
import { 
  User, 
  Bell, 
  Wrench, 
  Calendar, 
  CreditCard, 
  AlertTriangle,
  Activity
} from 'lucide-react';
import { 
  Navbar, 
  ProfileHeader, 
  QuickActions, 
  RecentActivity, 
  Announcements,
  NavItem,
  InfoItem,
  ActionCard,
  HistoryItem
} from '@/components/profile-components';

const StudentProfile = () => {
  const student = {
    name: "Vikash Kumar",
    email: "vikash@example.com",
    id: "HMS22104109",
    phone: "9905812623",
    branch: "B.Tech CSE",
    year: "3rd Year",
    room: "A-101",
    guardian: "Rajesh Kumar",
    guardianContact: "9876543210",
    address: "Patna, Bihar"
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar student={student} />

      <div className="flex min-h-[calc(100vh-56px)]">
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
          <ProfileHeader student={student} InfoItem={InfoItem} />
          <QuickActions 
            ActionCard={ActionCard} 
            Wrench={Wrench} 
            Calendar={Calendar} 
            CreditCard={CreditCard} 
            AlertTriangle={AlertTriangle} 
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentActivity Activity={Activity} HistoryItem={HistoryItem} />
            <Announcements />
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentProfile;
