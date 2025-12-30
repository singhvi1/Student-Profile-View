import React from 'react';
import { ChevronRight, Clock } from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

export const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false }) => (
  <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
    active 
      ? 'bg-indigo-50 text-indigo-600 shadow-sm border border-indigo-100' 
      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
  }`} data-testid={`nav-item-${label.toLowerCase()}`}>
    {icon}
    {label}
  </button>
);

interface InfoItemProps {
  label: string;
  value: string;
}

export const InfoItem: React.FC<InfoItemProps> = ({ label, value }) => (
  <div className="space-y-0.5">
    <p className="text-[10px] uppercase tracking-widest font-black text-slate-400">{label}</p>
    <p className="text-sm font-bold text-slate-800 leading-tight">{value}</p>
  </div>
);

interface ActionCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: string;
  borderColor: string;
  testid: string;
}

export const ActionCard: React.FC<ActionCardProps> = ({ icon, title, desc, color, borderColor, testid }) => (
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

interface HistoryItemProps {
  title: string;
  time: string;
  status: string;
  statusColor: string;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ title, time, status, statusColor }) => (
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
