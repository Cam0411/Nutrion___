
import React from 'react';
import { Notification } from '../types';
import { CheckCircle2, Info, AlertTriangle, Bell } from 'lucide-react';

interface Props {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
}

const Notifications: React.FC<Props> = ({ notifications, onMarkAsRead }) => {
  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] p-6 text-center">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <Bell className="text-slate-200" size={40} />
        </div>
        <p className="text-slate-400 font-medium">Bạn chưa có thông báo nào</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-slate-800">Thông báo</h2>
        <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-1 rounded-full uppercase">
          {notifications.filter(n => !n.isRead).length} Mới
        </span>
      </div>
      
      <div className="space-y-3">
        {notifications.map((notif) => (
          <div 
            key={notif.id}
            onClick={() => onMarkAsRead(notif.id)}
            className={`p-4 rounded-2xl border transition-all cursor-pointer ${
              notif.isRead ? 'bg-white border-slate-100 opacity-60' : 'bg-orange-50 border-orange-100 shadow-sm'
            }`}
          >
            <div className="flex gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                notif.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 
                notif.type === 'warning' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
              }`}>
                {notif.type === 'success' && <CheckCircle2 size={20} />}
                {notif.type === 'info' && <Info size={20} />}
                {notif.type === 'warning' && <AlertTriangle size={20} />}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-slate-800 text-sm">{notif.title}</h3>
                  <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap ml-2">
                    {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{notif.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
