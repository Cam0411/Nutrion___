
import React from 'react';
import { Booking } from '../types';
import { History, Calendar, Clock, User, CheckCircle2 } from 'lucide-react';

interface Props {
  bookings: Booking[];
}

const HistoryView: React.FC<Props> = ({ bookings }) => {
  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] p-6 text-center">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <History className="text-slate-200" size={40} />
        </div>
        <p className="text-slate-400 font-medium">Bạn chưa có lịch hẹn nào</p>
      </div>
    );
  }

  return (
    <div className="p-6 pb-24 animate-in fade-in duration-500">
      <h1 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <History className="text-blue-500" size={24} /> Lịch sử tư vấn
      </h1>
      
      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                <CheckCircle2 size={12} /> Đã xác nhận
              </div>
              <p className="text-[10px] font-bold text-slate-400">ID: {booking.id}</p>
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                <User size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-800">{booking.expertName}</p>
                <p className="text-[10px] text-slate-500">Chuyên gia tư vấn</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-slate-50 pt-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 p-2 rounded-xl">
                <Calendar size={14} className="text-blue-500" /> {booking.date}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 p-2 rounded-xl">
                <Clock size={14} className="text-blue-500" /> {booking.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;
