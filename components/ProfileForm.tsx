
import React, { useState } from 'react';
/* Fixed: ActivityLevel is now exported from types */
import { UserProfile, GoalType, ActivityLevel } from '../types';
import { GOAL_LABELS } from '../constants';

interface Props {
  onSubmit: (data: UserProfile) => void;
  initialData?: UserProfile;
}

const ProfileForm: React.FC<Props> = ({ onSubmit, initialData }) => {
  /* Fixed: Ensured default state handles all required properties of UserProfile */
  const [formData, setFormData] = useState<UserProfile>(initialData || {
    phone: '',
    dob: '',
    name: '',
    age: 25,
    gender: 'male',
    weight: 60,
    height: 170,
    goal: GoalType.WEIGHT_LOSS,
    activityLevel: ActivityLevel.MODERATELY_ACTIVE,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'age' || name === 'weight' || name === 'height') ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() === '') return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Họ và tên</label>
          <input
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            placeholder="Nhập tên của bạn"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Mục tiêu của bạn</label>
          <select
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
          >
            {Object.entries(GOAL_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Cân nặng (kg)</label>
          <input
            required
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Chiều cao (cm)</label>
          <input
            required
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Độ tuổi</label>
          <input
            required
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Mức độ vận động</label>
          <select
            name="activityLevel"
            value={formData.activityLevel}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            <option value={ActivityLevel.SEDENTARY}>Ít vận động (văn phòng)</option>
            <option value={ActivityLevel.LIGHTLY_ACTIVE}>Vận động nhẹ (1-3 ngày/tuần)</option>
            <option value={ActivityLevel.MODERATELY_ACTIVE}>Vận động vừa (3-5 ngày/tuần)</option>
            <option value={ActivityLevel.VERY_ACTIVE}>Vận động mạnh (6-7 ngày/tuần)</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl hover:bg-emerald-700 transform active:scale-[0.98] transition-all shadow-lg shadow-emerald-200"
      >
        {initialData ? 'Cập nhật hồ sơ' : 'Tiếp tục hành trình'}
      </button>
    </form>
  );
};

export default ProfileForm;
