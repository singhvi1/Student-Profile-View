import React from 'react';
import { User, MapPin, CreditCard, Clock, Shield, FileText, Activity } from 'lucide-react';

const StudentProfile = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
      
      {/* Page Title */}
      <div className="mb-8 flex justify-between items-center" data-testid="header-profile">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            My Profile
          </h1>
          <p className="text-slate-400">Welcome back, Rishabh</p>
        </div>
        <span className="px-4 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 text-sm font-medium" data-testid="status-checked-in">
          ● Checked In
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN - Identity Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center shadow-xl">
            <div className="relative mb-4">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-1">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                   {/* Placeholder for Image */}
                   <User size={64} className="text-slate-400" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-blue-500 p-2 rounded-full border-4 border-slate-800">
                <Shield size={16} className="text-white" />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-white" data-testid="text-student-name">Rishabh Govind Rao</h2>
            <p className="text-blue-400 font-medium">Civil Engineering • 3rd Year</p>
            <p className="text-slate-500 text-sm mt-1">ID: PEC-2023-CIV-042</p>

            <div className="w-full mt-6 space-y-3">
              <div className="flex justify-between text-sm border-b border-white/10 pb-2">
                <span className="text-slate-400">Phone</span>
                <span data-testid="text-phone">+91 98765 43210</span>
              </div>
              <div className="flex justify-between text-sm border-b border-white/10 pb-2">
                <span className="text-slate-400">Email</span>
                <span data-testid="text-email">rishabh@pec.edu</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Blood Group</span>
                <span data-testid="text-blood-group">O+</span>
              </div>
            </div>
          </div>
          
          {/* Quick Actions Card */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-slate-200">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 rounded-xl text-sm transition flex flex-col items-center gap-2 border border-blue-500/30 cursor-pointer" data-testid="button-gate-pass">
                <Clock size={20} /> Gate Pass
              </button>
              <button className="p-3 bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 rounded-xl text-sm transition flex flex-col items-center gap-2 border border-purple-500/30 cursor-pointer" data-testid="button-pay-fees">
                <CreditCard size={20} /> Pay Fees
              </button>
              <button className="p-3 bg-orange-600/20 hover:bg-orange-600/40 text-orange-300 rounded-xl text-sm transition flex flex-col items-center gap-2 border border-orange-500/30 cursor-pointer" data-testid="button-complaint">
                <Activity size={20} /> Complaint
              </button>
              <button className="p-3 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-300 rounded-xl text-sm transition flex flex-col items-center gap-2 border border-emerald-500/30 cursor-pointer" data-testid="button-documents">
                <FileText size={20} /> Documents
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Dashboard Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Room Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 p-5 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400"><MapPin size={20} /></div>
                <h3 className="text-slate-400 text-sm font-medium">Room Details</h3>
              </div>
              <p className="text-2xl font-bold text-white" data-testid="stat-room">304-B</p>
              <p className="text-xs text-slate-500">Shivalik Hostel • Block A</p>
            </div>

            {/* Mess Status */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 p-5 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-400"><CreditCard size={20} /></div>
                <h3 className="text-slate-400 text-sm font-medium">Mess Dues</h3>
              </div>
              <p className="text-2xl font-bold text-white" data-testid="stat-dues">₹ 0.00</p>
              <p className="text-xs text-green-400">No Pending Dues</p>
            </div>

            {/* Attendance/Nights */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 p-5 rounded-2xl shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400"><Activity size={20} /></div>
                <h3 className="text-slate-400 text-sm font-medium">Attendance</h3>
              </div>
              <p className="text-2xl font-bold text-white" data-testid="stat-attendance">92%</p>
              <p className="text-xs text-slate-500">Present this month</p>
            </div>
          </div>

          {/* Recent History / Notification Panel */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 min-h-[300px] shadow-xl">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-lg font-semibold text-slate-200">Recent Activity</h3>
               <button className="text-sm text-blue-400 hover:text-blue-300 cursor-pointer" data-testid="button-view-all">View All</button>
             </div>

             <div className="space-y-4">
               {/* Activity Item 1 */}
               <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-white/5 hover:bg-slate-800/50 transition" data-testid="activity-item-1">
                 <div className="flex items-center gap-4">
                   <div className="p-2 bg-green-500/20 rounded-full text-green-400">
                     <Clock size={18} />
                   </div>
                   <div>
                     <p className="font-medium text-slate-200">Gate Pass Approved</p>
                     <p className="text-xs text-slate-400">Going to: Market • 5:00 PM Today</p>
                   </div>
                 </div>
                 <span className="text-xs font-bold text-green-400 bg-green-500/10 px-2 py-1 rounded">APPROVED</span>
               </div>

               {/* Activity Item 2 */}
               <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-white/5 hover:bg-slate-800/50 transition" data-testid="activity-item-2">
                 <div className="flex items-center gap-4">
                   <div className="p-2 bg-red-500/20 rounded-full text-red-400">
                     <Shield size={18} />
                   </div>
                   <div>
                     <p className="font-medium text-slate-200">Maintenance Request</p>
                     <p className="text-xs text-slate-400">Issue: Fan not working • Room 304</p>
                   </div>
                 </div>
                 <span className="text-xs font-bold text-yellow-400 bg-yellow-500/10 px-2 py-1 rounded">IN PROGRESS</span>
               </div>

                {/* Activity Item 3 */}
               <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-white/5 hover:bg-slate-800/50 transition" data-testid="activity-item-3">
                 <div className="flex items-center gap-4">
                   <div className="p-2 bg-blue-500/20 rounded-full text-blue-400">
                     <CreditCard size={18} />
                   </div>
                   <div>
                     <p className="font-medium text-slate-200">Mess Fee Payment</p>
                     <p className="text-xs text-slate-400">Transaction ID: #Tx992831</p>
                   </div>
                 </div>
                 <span className="text-xs font-bold text-slate-400 bg-slate-500/10 px-2 py-1 rounded">COMPLETED</span>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
