
import React, { useState, useEffect } from 'react';
import { UserProfile, HealthProfile, Expert, Booking } from '../types';
import { EXPERTS, TIME_SLOTS, GOAL_LABELS, VIETNAM_PROVINCES, VIETNAM_WARDS } from '../constants';
import { ChevronLeft, Clock, CheckCircle, Info, X } from 'lucide-react';

interface Props {
  user: UserProfile;
  onBack: () => void;
  onUpdateProfile: (hp: HealthProfile) => void;
  onBookingSuccess: (booking: Booking) => void;
}

const BookingFlow: React.FC<Props> = ({ user, onBack, onUpdateProfile, onBookingSuccess }) => {
  const [step, setStep] = useState<'experts' | 'profile' | 'calendar' | 'success'>('experts');
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [occupiedSlots, setOccupiedSlots] = useState<string[]>([]);
  const [hpForm, setHpForm] = useState<HealthProfile>(user.detailedProfile || {
    fullName: user.name, 
    phone: user.phone, 
    email: '', 
    dob: user.dob, 
    gender: user.gender,
    job: '', 
    province: '', 
    ward: '', 
    address: ''
  });

  useEffect(() => {
    // Lấy danh sách lịch đã bị đăng ký từ localStorage
    const saved = localStorage.getItem('global_occupied_slots');
    if (saved) setOccupiedSlots(JSON.parse(saved));
  }, []);

  const handleExpertSelect = (ex: Expert) => {
    setSelectedExpert(ex);
    setStep(user.detailedProfile ? 'calendar' : 'profile');
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(hpForm);
    setStep('calendar');
  };

  const handleConfirmBooking = () => {
    const slotKey = `${selectedExpert?.id}_${selectedDate}_${selectedTime}`;
    const newOccupied = [...occupiedSlots, slotKey];
    localStorage.setItem('global_occupied_slots', JSON.stringify(newOccupied));
    setOccupiedSlots(newOccupied);

    const booking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      expertId: selectedExpert!.id,
      expertName: selectedExpert!.name,
      date: selectedDate!,
      time: selectedTime!,
      status: 'confirmed'
    };

    onBookingSuccess(booking);
    setStep('success');
  };

  const renderCalendar = () => {
    const dates = [];
    const daysInMonth = 30;
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `2023-11-${i.toString().padStart(2, '0')}`;
      const dayOfWeek = (i + 2) % 7; 
      let status: 'green' | 'grey' = (dayOfWeek === 0 || dayOfWeek === 6) ? 'grey' : 'green';

      dates.push(
        <button
          key={i}
          disabled={status === 'grey'}
          onClick={() => setSelectedDate(dateStr)}
          className={`aspect-square rounded-xl flex items-center justify-center font-bold text-xs transition-all ${
            selectedDate === dateStr ? 'ring-2 ring-orange-500 scale-110' : ''
          } ${
            status === 'green' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' :
            'bg-slate-100 text-slate-300'
          }`}
        >
          {i}
        </button>
      );
    }
    return dates;
  };

  if (step === 'experts') {
    return (
      <div className="p-6">
        <button onClick={onBack} className="mb-4 text-slate-400 p-2 hover:bg-slate-100 rounded-full transition-colors"><ChevronLeft /></button>
        <h1 className="text-xl font-bold mb-6">Chọn chuyên gia tư vấn</h1>
        <div className="grid gap-4">
          {EXPERTS.map(ex => (
            <button key={ex.id} onClick={() => handleExpertSelect(ex)} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-orange-500 hover:shadow-md transition-all text-left group">
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 ring-4 ring-slate-50 group-hover:ring-orange-100">
                 <img src={ex.avatar} alt={ex.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <p className="font-bold text-slate-800">{ex.name}</p>
                <p className="text-xs text-orange-500 font-bold mb-1 uppercase tracking-tighter">{GOAL_LABELS[ex.specialty]}</p>
                <p className="text-[10px] text-slate-400 line-clamp-2">{ex.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === 'profile') {
    return (
      <div className="p-6 h-screen overflow-y-auto pb-20 no-scrollbar">
        <button onClick={() => setStep('experts')} className="mb-4 text-slate-400"><ChevronLeft /></button>
        <h1 className="text-xl font-bold mb-2">Thông tin liên hệ</h1>
        <p className="text-sm text-slate-500 mb-6">Thông tin này giúp chúng tôi liên hệ hỗ trợ bạn tốt nhất.</p>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <input placeholder="Họ tên" required value={hpForm.fullName} onChange={e => setHpForm({...hpForm, fullName: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none border border-transparent focus:border-orange-500" />
          <input placeholder="Số điện thoại" required value={hpForm.phone} onChange={e => setHpForm({...hpForm, phone: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none border border-transparent focus:border-orange-500" />
          <input placeholder="Email" required type="email" value={hpForm.email} onChange={e => setHpForm({...hpForm, email: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none border border-transparent focus:border-orange-500" />
          <div className="grid grid-cols-2 gap-4">
             <select required value={hpForm.province} onChange={e => setHpForm({...hpForm, province: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none">
                <option value="">Tỉnh/Thành</option>
                {VIETNAM_PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
             </select>
             <select required value={hpForm.ward} onChange={e => setHpForm({...hpForm, ward: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none">
                <option value="">Phường/Xã</option>
                {VIETNAM_WARDS.map(w => <option key={w} value={w}>{w}</option>)}
             </select>
          </div>
          <textarea placeholder="Địa chỉ cụ thể" required value={hpForm.address} onChange={e => setHpForm({...hpForm, address: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none h-24" />
          <button type="submit" className="w-full bg-orange-500 text-white font-bold py-4 rounded-2xl">Lưu và Tiếp tục</button>
        </form>
      </div>
    );
  }

  if (step === 'calendar') {
    return (
      <div className="p-6">
        <button onClick={() => setStep('experts')} className="mb-4 text-slate-400"><ChevronLeft /></button>
        <h1 className="text-xl font-bold mb-6">Lịch hẹn của bạn</h1>
        
        <div className="bg-slate-50 p-4 rounded-3xl mb-6">
          <div className="grid grid-cols-7 gap-2">
            {renderCalendar()}
          </div>
        </div>

        {selectedDate && (
          <div className="animate-in fade-in slide-in-from-top-2">
            <h2 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
              <Clock size={18} className="text-orange-500" /> Chọn khung giờ trống
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map(t => {
                const isOccupied = occupiedSlots.includes(`${selectedExpert?.id}_${selectedDate}_${t}`);
                return (
                  <button
                    key={t}
                    disabled={isOccupied}
                    onClick={() => setSelectedTime(t)}
                    className={`relative p-2 text-xs font-bold rounded-xl transition-all h-12 flex items-center justify-center ${
                      selectedTime === t ? 'bg-orange-500 text-white shadow-lg z-10 scale-105' :
                      isOccupied ? 'bg-rose-500 text-white cursor-not-allowed border-none' :
                      'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {isOccupied ? <X size={14} className="stroke-[3px]" /> : t}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button 
          disabled={!selectedDate || !selectedTime}
          onClick={handleConfirmBooking}
          className="w-full bg-orange-500 text-white font-bold py-4 rounded-2xl mt-8 disabled:opacity-50 shadow-lg shadow-orange-100"
        >
          Xác nhận đặt lịch
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 h-screen flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
       <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 scale-125">
         <CheckCircle size={48} />
       </div>
       <h1 className="text-2xl font-bold text-slate-800 mb-2">Thành công!</h1>
       <p className="text-sm text-slate-500 mb-8 max-w-xs">
          Lịch hẹn với <b>{selectedExpert?.name}</b> đã được lưu vào hệ thống. Hẹn gặp bạn lúc {selectedTime} ngày {selectedDate}.
       </p>
       <button onClick={onBack} className="w-full max-w-xs bg-slate-800 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform">Quay lại trang chính</button>
    </div>
  );
};

export default BookingFlow;
