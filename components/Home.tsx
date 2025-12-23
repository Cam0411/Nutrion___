
import React from 'react';
import { UserProfile } from '../types';
import { Calendar, History, Heart, HelpCircle, Star, ChevronRight } from 'lucide-react';
import Logo from './Logo';

interface Props {
  user: UserProfile;
  onStartBooking: () => void;
  onNavigate: (tab: any) => void;
  onOpenArticle: (id: string) => void;
}

const Home: React.FC<Props> = ({ user, onStartBooking, onNavigate, onOpenArticle }) => {
  const menuItems = [
    { id: 'book', label: 'Đặt lịch tư vấn', icon: Calendar, color: 'bg-orange-500', action: onStartBooking },
    { id: 'history', label: 'Lịch sử đặt lịch', icon: History, color: 'bg-blue-500', action: () => onNavigate('history') },
    { id: 'health', label: 'Hồ sơ sức khỏe', icon: Heart, color: 'bg-rose-500', action: () => onNavigate('health') },
    { id: 'support', label: 'Hỗ trợ & HD', icon: HelpCircle, color: 'bg-slate-500', action: () => onNavigate('support') },
  ];

  return (
    <div className="p-6 pb-24 animate-in fade-in duration-500">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Chào buổi sáng</h2>
          <h1 className="text-xl font-bold text-slate-800">{user.name || 'Bạn'} 👋</h1>
        </div>
        <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center overflow-hidden border border-slate-100 p-1">
           <Logo className="w-full h-full" showText={false} />
        </div>
      </header>

      {/* Grid Menu */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {menuItems.map((item) => (
          <button 
            key={item.id}
            onClick={item.action}
            className="flex flex-col items-start p-4 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-all active:scale-95 text-left group"
          >
            <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center text-white mb-3 shadow-lg shadow-slate-100 group-hover:scale-110 transition-transform`}>
              <item.icon size={20} />
            </div>
            <span className="text-sm font-bold text-slate-700 leading-tight">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Highlights */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <Star className="text-orange-500" size={18} fill="currentColor" /> Tin nổi bật
          </h3>
        </div>
        
        <div className="space-y-4">
          <div 
            onClick={() => onOpenArticle('eatclean-1')}
            className="relative rounded-[2rem] overflow-hidden h-48 bg-slate-200 shadow-lg shadow-slate-100 group cursor-pointer"
          >
             <img 
               src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=500" 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
               alt="Eat clean"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 flex flex-col justify-end">
                <p className="text-white font-bold text-lg leading-tight">Chế độ Eat Clean cho người bận rộn: Bí quyết 5 phút</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full text-white font-bold uppercase">Kiến thức</span>
                  <p className="text-white/70 text-[10px] font-bold uppercase tracking-wider">Xem ngay <ChevronRight size={10} className="inline ml-1" /></p>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
