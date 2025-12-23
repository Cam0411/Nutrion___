
import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, ChatMessage } from '../types';
import { getNutritionAdvice } from '../services/geminiService';
import { Send, User, Bot, Loader2, Info } from 'lucide-react';
/* Fixed: Added GOAL_LABELS import to render goal nicely */
import { GOAL_LABELS } from '../constants';

interface Props {
  profile: UserProfile;
}

const AIConsultant: React.FC<Props> = ({ profile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    /* Fixed: profile.goal now exists after updating UserProfile interface */
    { role: 'model', content: `Chào ${profile.name}! Tôi là trợ lý dinh dưỡng AI của bạn. Dựa trên hồ sơ của bạn, tôi có thể tư vấn chi tiết về lộ trình ${GOAL_LABELS[profile.goal]}. Bạn có thắc mắc gì về thực đơn hay chế độ tập luyện không?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    const response = await getNutritionAdvice(profile, newMessages);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="font-bold text-slate-800">Chuyên gia AI</h2>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Đang trực tuyến
            </p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-slate-600 p-2">
          <Info size={20} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}>
            <div className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-slate-100 text-slate-600' : 'bg-emerald-100 text-emerald-600'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
              }`}>
                {msg.content.split('\n').map((line, idx) => (
                  <p key={idx} className={idx > 0 ? 'mt-2' : ''}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="flex gap-3 items-center bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
               <Loader2 className="animate-spin text-emerald-600" size={16} />
               <span className="text-xs font-medium text-slate-500 italic">Chuyên gia đang suy nghĩ...</span>
             </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-50 border-t border-slate-100">
        <form onSubmit={handleSend} className="relative flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hỏi về calo, protein, hoặc món ăn..."
            className="w-full pl-4 pr-12 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1.5 bottom-1.5 w-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center hover:bg-emerald-700 disabled:opacity-50 transition-all"
          >
            <Send size={18} />
          </button>
        </form>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
           {["Thực đơn Eat Clean ngày mai", "Làm sao để tăng cơ nhanh?", "Trái cây nào ít đường?"].map(hint => (
             <button 
                key={hint}
                onClick={() => setInput(hint)}
                className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-full whitespace-nowrap hover:border-emerald-500 hover:text-emerald-600 transition-all"
             >
               {hint}
             </button>
           ))}
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;
