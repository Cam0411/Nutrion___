
import React from 'react';
import { UserProfile } from '../types';
import { Heart, TrendingDown, TrendingUp, Scale, Target } from 'lucide-react';

interface Props {
  user: UserProfile;
}

const HealthResultView: React.FC<Props> = ({ user }) => {
  const initialWeight = user.detailedProfile?.initialWeight || user.weight;
  const currentWeight = user.weight;
  const goalWeight = user.detailedProfile?.goalWeight || (user.goal === 'WEIGHT_LOSS' ? user.weight - 5 : user.weight + 5);
  const diff = currentWeight - initialWeight;
  const isImproved = user.goal === 'WEIGHT_LOSS' ? diff <= 0 : diff >= 0;

  return (
    <div className="p-6 pb-24 animate-in fade-in duration-500">
      <h1 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Heart className="text-rose-500" size={24} /> Kết quả tư vấn
      </h1>

      {/* Progress Card */}
      <div className="bg-slate-900 rounded-[2rem] p-6 text-white mb-6 relative overflow-hidden shadow-xl">
        <div className="relative z-10">
          <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1">Cân nặng hiện tại</p>
          <div className="flex items-end gap-2 mb-6">
            <h2 className="text-4xl font-black">{currentWeight}</h2>
            <span className="text-lg font-bold mb-1 opacity-60">kg</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
                <p className="text-[10px] font-bold opacity-50 uppercase mb-1 flex items-center gap-1">
                  <Scale size={10} /> Khởi đầu
                </p>
                <p className="font-bold">{initialWeight} kg</p>
             </div>
             <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
                <p className="text-[10px] font-bold opacity-50 uppercase mb-1 flex items-center gap-1">
                  <Target size={10} /> Mục tiêu
                </p>
                <p className="font-bold">{goalWeight} kg</p>
             </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
      </div>

      {/* Improvement Summary */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4 uppercase text-xs tracking-widest">Đánh giá tiến trình</h3>
        
        <div className={`flex items-center gap-4 p-4 rounded-2xl mb-4 ${isImproved ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isImproved ? 'bg-emerald-100' : 'bg-rose-100'}`}>
            {diff < 0 ? <TrendingDown size={20} /> : <TrendingUp size={20} />}
          </div>
          <div>
            <p className="text-sm font-bold">Thay đổi: {Math.abs(diff)}kg</p>
            <p className="text-[10px] font-medium opacity-80">
              {isImproved ? 'Bạn đang đi đúng lộ trình tư vấn!' : 'Hãy cố gắng hơn để đạt mục tiêu nhé.'}
            </p>
          </div>
        </div>

        <div className="space-y-4">
           <div className="flex justify-between items-center text-sm">
             <span className="text-slate-500">Thể trạng hiện tại:</span>
             <span className="font-bold">{(currentWeight / ((user.height/100)**2)).toFixed(1)} BMI</span>
           </div>
           <div className="flex justify-between items-center text-sm">
             <span className="text-slate-500">Mục tiêu:</span>
             <span className="font-bold text-orange-500">Tư vấn {user.goal === 'WEIGHT_LOSS' ? 'giảm' : 'tăng'} mỡ</span>
           </div>
        </div>
      </div>
      
      <p className="text-center text-[10px] text-slate-400 mt-8 leading-relaxed font-medium">
        Kết quả sẽ được cập nhật chính xác nhất sau mỗi đợt tư vấn trực tiếp cùng chuyên gia.
      </p>
    </div>
  );
};

export default HealthResultView;
