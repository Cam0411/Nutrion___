
import React from 'react';
import { HelpCircle, ChevronRight, Check } from 'lucide-react';

const SupportView: React.FC = () => {
  const steps = [
    { title: 'Chọn chuyên gia', desc: 'Chọn bác sĩ hoặc HLV phù hợp với mục tiêu sức khỏe của bạn.' },
    { title: 'Cập nhật hồ sơ', desc: 'Điền thông tin liên hệ và tình trạng sức khỏe ban đầu.' },
    { title: 'Chọn ngày giờ', desc: 'Lựa chọn khung giờ trống phù hợp với lịch cá nhân.' },
    { title: 'Nhận xác nhận', desc: 'Hệ thống gửi thông báo và chuyên gia sẽ liên hệ tư vấn.' },
  ];

  return (
    <div className="p-6 pb-24 animate-in fade-in duration-500">
      <h1 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <HelpCircle className="text-slate-500" size={24} /> Hướng dẫn đặt lịch
      </h1>

      <div className="space-y-6">
        <div className="bg-orange-50 border border-orange-100 rounded-[2rem] p-6">
          <h2 className="font-black text-orange-600 mb-4 text-sm uppercase tracking-widest">Quy trình 4 bước đơn giản</h2>
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4 relative">
                {i < steps.length - 1 && (
                  <div className="absolute left-[15px] top-[30px] bottom-[-20px] w-0.5 bg-orange-200 border-dashed border-l"></div>
                )}
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs shrink-0 z-10 shadow-lg shadow-orange-200">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">{step.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
           <h3 className="font-bold text-slate-800 mb-3 text-sm">Câu hỏi thường gặp</h3>
           <div className="space-y-2">
             {['Tôi có thể đổi lịch sau khi đặt không?', 'Làm sao để liên hệ trực tiếp chuyên gia?'].map((q, i) => (
               <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl group cursor-pointer hover:bg-slate-100 transition-colors">
                 <span className="text-xs font-bold text-slate-600">{q}</span>
                 <ChevronRight size={14} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default SupportView;
