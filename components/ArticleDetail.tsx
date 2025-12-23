
import React from 'react';
import { ChevronLeft, Clock, Zap, Salad } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const ArticleDetail: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-white animate-in slide-in-from-right duration-300 relative">
      {/* Header Image Section */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800" 
          className="w-full h-full object-cover" 
          alt="Eat clean header"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        
        {/* Back Button - Increased Z-Index to ensure clickability */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onBack();
          }}
          className="absolute top-6 left-6 w-10 h-10 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 shadow-lg hover:bg-white transition-all active:scale-90 z-50"
          aria-label="Quay lại"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="px-6 -mt-10 relative z-10 pb-24">
        <div className="bg-orange-500 rounded-3xl p-6 text-white shadow-xl shadow-orange-100 mb-6">
          <h1 className="text-2xl font-extrabold leading-tight">Bí quyết Eat Clean: Nhanh - Gọn - Bổ cho dân văn phòng</h1>
          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-1 text-xs font-bold opacity-80">
              <Clock size={14} /> 5 phút mỗi sáng
            </div>
            <div className="flex items-center gap-1 text-xs font-bold opacity-80">
              <Salad size={14} /> 100% Tự nhiên
            </div>
          </div>
        </div>

        <article className="prose prose-slate max-w-none text-slate-600 space-y-4">
          <p className="font-medium text-slate-800 italic border-l-4 border-orange-500 pl-4">
            Bạn quá bận rộn để chuẩn bị bữa ăn lành mạnh? Đừng lo, Eat Clean không có nghĩa là phải nấu nướng cầu kỳ hàng giờ đồng hồ.
          </p>
          
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mt-6">
            <Zap className="text-orange-500" size={18} /> 1. Chuẩn bị thực phẩm "Pre-cut"
          </h2>
          <p>
            Dành 30 phút ngày Chủ Nhật để rửa sạch, thái nhỏ rau củ (cà rốt, súp lơ, ớt chuông) và để vào hộp kín trong tủ lạnh. Khi cần chỉ mất 2 phút để xào hoặc luộc.
          </p>

          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mt-6">
            <Salad className="text-orange-500" size={18} /> 2. Công thức bữa sáng Overnight Oats
          </h2>
          <p>
            Kết hợp yến mạch, sữa tươi ít béo và hạt chia vào một hũ nhỏ trước khi đi ngủ. Sáng mai bạn chỉ cần lấy từ tủ lạnh và thưởng thức ngay, không tốn dù chỉ 1 giây chế biến.
          </p>

          <div className="bg-slate-50 p-5 rounded-2xl border border-dashed border-slate-300 mt-8">
            <h3 className="font-bold text-slate-800 mb-2">💡 Mẹo nhỏ cho bạn:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm font-medium">
              <li>Uống một ly nước ấm ngay khi thức dậy.</li>
              <li>Sử dụng các loại hạt như hạnh nhân, óc chó làm bữa phụ.</li>
              <li>Hạn chế tối đa gia vị có chứa đường và bột ngọt.</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
};

export default ArticleDetail;
