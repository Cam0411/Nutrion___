
import React, { useState } from 'react';
// Added ActivityLevel to the import to use it for type-safe state management
import { UserProfile, ActivityLevel } from '../types';

interface Props {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<Props> = ({ onComplete }) => {
  // Fixed: Initialized activityLevel with ActivityLevel enum instead of a plain string
  const [form, setForm] = useState<Partial<UserProfile>>({
    gender: 'male',
    activityLevel: ActivityLevel.MODERATELY_ACTIVE
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(form as UserProfile);
  };

  return (
    <div className="min-h-screen bg-white p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-2">Chào mừng bạn!</h1>
      <p className="text-sm text-slate-500 mb-8">Hãy cho chúng tôi biết thêm về bạn để tư vấn chính xác hơn.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase">Họ và tên</label>
          <input required type="text" onChange={(e) => setForm({...form, name: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none" />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase">Ngày sinh</label>
          <input required type="date" onChange={(e) => setForm({...form, dob: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase">Chiều cao (cm)</label>
            <input required type="number" onChange={(e) => setForm({...form, height: Number(e.target.value)})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase">Cân nặng (kg)</label>
            <input required type="number" onChange={(e) => setForm({...form, weight: Number(e.target.value)})} className="w-full p-4 bg-slate-50 rounded-2xl outline-none" />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase">Mức độ vận động</label>
          {/* Fixed: Cast e.target.value to ActivityLevel to match the UserProfile type definition and added missing enum options */}
          <select 
            value={form.activityLevel}
            onChange={(e) => setForm({...form, activityLevel: e.target.value as ActivityLevel})} 
            className="w-full p-4 bg-slate-50 rounded-2xl outline-none"
          >
            <option value={ActivityLevel.SEDENTARY}>Ít vận động</option>
            <option value={ActivityLevel.LIGHTLY_ACTIVE}>Vận động nhẹ</option>
            <option value={ActivityLevel.MODERATELY_ACTIVE}>Vừa phải</option>
            <option value={ActivityLevel.VERY_ACTIVE}>Vận động mạnh</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-orange-500 text-white font-bold py-4 rounded-2xl mt-4">Hoàn tất thiết lập</button>
      </form>
    </div>
  );
};

export default Onboarding;
