
import React from 'react';
import { UserProfile } from '../types';
import { User, ShieldCheck, FileText, Scale, LogOut, ChevronRight, Smartphone } from 'lucide-react';
import Logo from './Logo';

interface Props {
  user: UserProfile;
  onLogout: () => void;
}

const Profile: React.FC<Props> = ({ user, onLogout }) => {
  const menuItems = [
    { icon: FileText, label: 'Điều khoản dịch vụ', color: 'text-blue-500' },
    { icon: ShieldCheck, label: 'Chính sách bảo mật', color: 'text-emerald-500' },
    { icon: Scale, label: 'Quy định sử dụng', color: 'text-purple-500' },
  ];

  return (
    <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-8 text-center">
        <Logo className="w-24 h-24 mx-auto mb-2" showText={false} />
        <h1 className="text-xl font-bold text-slate-800">Hồ sơ của tôi</h1>
      </header>

      {/* User Info Card */}
      <div className="bg-orange-500 rounded-[2.5rem] p-6 text-white shadow-xl shadow-orange-100 mb-8 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
              <User size={32} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold">{user.name || 'Người dùng'}</h2>
              <div className="flex items-center gap-1 opacity-80 text-xs">
                <Smartphone size={12} />
                <span>{user.phone}</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center bg-white/10 backdrop-blur-sm rounded-2xl p-3 text-[10px] font-bold">
            <div>
              <p className="opacity-70">BMI</p>
              <p className="text-sm">{(user.weight / ((user.height / 100) ** 2)).toFixed(1)}</p>
            </div>
            <div className="border-x border-white/20">
              <p className="opacity-70">Cân nặng</p>
              <p className="text-sm">{user.weight}kg</p>
            </div>
            <div>
              <p className="opacity-70">Chiều cao</p>
              <p className="text-sm">{user.height}cm</p>
            </div>
          </div>
        </div>
        {/* Decorative circle */}
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"></div>
      </div>

      {/* Settings List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4 mb-2">Pháp lý & Quy định</h3>
        {menuItems.map((item, idx) => (
          <button 
            key={idx}
            className="w-full flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-xl bg-slate-50 ${item.color}`}>
                <item.icon size={20} />
              </div>
              <span className="text-sm font-bold text-slate-700">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
          </button>
        ))}

        <div className="pt-6">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-3 p-4 bg-rose-50 text-rose-600 rounded-2xl font-bold hover:bg-rose-100 transition-colors border border-rose-100"
          >
            <LogOut size={20} />
            <span>Đăng xuất tài khoản</span>
          </button>
        </div>
      </div>

      <p className="text-center text-[10px] text-slate-400 mt-12 font-medium">
        Phiên bản 1.0.0 • Nutrion Counselling
      </p>
    </div>
  );
};

export default Profile;
