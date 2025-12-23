
import React, { useState } from 'react';
import { Smartphone, Lock, ArrowRight } from 'lucide-react';
import Logo from './Logo';

interface Props {
  onSuccess: (phone: string) => void;
}

const Login: React.FC<Props> = ({ onSuccess }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Giả lập xử lý đăng nhập và chuyển thẳng vào trong
    setTimeout(() => {
      setLoading(false);
      onSuccess(phone);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 max-w-md mx-auto">
      <div className="mb-12">
        <Logo className="w-48 h-48" />
      </div>

      <form onSubmit={handleLogin} className="w-full space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="relative">
          <Smartphone className="absolute left-4 top-4 text-slate-400" size={20} />
          <input 
            required
            type="tel"
            placeholder="Số điện thoại"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-orange-500 transition-all font-medium"
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
          <input 
            required
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-orange-500 transition-all font-medium"
          />
        </div>
        <button 
          type="submit"
          disabled={loading}
          className="w-full bg-orange-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-orange-100 flex items-center justify-center gap-2 hover:bg-orange-600 transition-all active:scale-[0.98] disabled:opacity-50"
        >
          {loading ? 'Đang xử lý...' : 'Đăng nhập'} <ArrowRight size={20} />
        </button>
        <p className="text-center text-sm text-slate-500 mt-4">Chưa có tài khoản? <span className="text-orange-500 font-bold cursor-pointer underline underline-offset-4">Đăng ký ngay</span></p>
      </form>
    </div>
  );
};

export default Login;
