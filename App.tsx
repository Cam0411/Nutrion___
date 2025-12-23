
import React, { useState, useEffect } from 'react';
import { UserProfile, HealthProfile, GoalType, ActivityLevel, Notification, Booking } from './types';
import Login from './components/Login';
import Onboarding from './components/Onboarding';
import Home from './components/Home';
import BookingFlow from './components/BookingFlow';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import HistoryView from './components/HistoryView';
import HealthResultView from './components/HealthResultView';
import SupportView from './components/SupportView';
import ArticleDetail from './components/ArticleDetail';
import { syncToCloud } from './services/syncService';
import { Home as HomeIcon, Bell, LayoutGrid, User as UserIcon } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<'auth' | 'onboarding' | 'main' | 'booking' | 'article'>('auth');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'notif' | 'features' | 'profile' | 'history' | 'health' | 'support'>('home');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('nutrion_user');
    const savedNotifs = localStorage.getItem('nutrion_notifications');
    const savedBookings = localStorage.getItem('user_bookings');
    
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setStep('main');
      } catch (e) {
        localStorage.removeItem('nutrion_user');
      }
    }

    if (savedNotifs) {
      try {
        setNotifications(JSON.parse(savedNotifs));
      } catch (e) {
        localStorage.removeItem('nutrion_notifications');
      }
    }

    if (savedBookings) {
      try {
        setBookings(JSON.parse(savedBookings));
      } catch (e) {
        localStorage.removeItem('user_bookings');
      }
    }
  }, []);

  const saveNotifs = (newNotifs: Notification[]) => {
    setNotifications(newNotifs);
    localStorage.setItem('nutrion_notifications', JSON.stringify(newNotifs));
  };

  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('user_bookings', JSON.stringify(newBookings));
  };

  const handleLoginSuccess = (phone: string) => {
    setUser({ 
      phone, 
      name: '', 
      dob: '', 
      age: 0, 
      gender: 'male', 
      weight: 0, 
      height: 0, 
      goal: GoalType.WEIGHT_LOSS, 
      activityLevel: ActivityLevel.SEDENTARY 
    });
    setStep('onboarding');
  };

  const handleOnboardingComplete = (profile: Partial<UserProfile>) => {
    if (user) {
      const updatedUser = { ...user, ...profile } as UserProfile;
      setUser(updatedUser);
      localStorage.setItem('nutrion_user', JSON.stringify(updatedUser));
      setStep('main');
      // Đồng bộ hồ sơ lên Google Sheets
      syncToCloud('saveProfile', updatedUser);
    }
  };

  const handleDetailedProfileComplete = (hp: HealthProfile) => {
    if (user) {
      const updated = { ...user, detailedProfile: hp };
      setUser(updated);
      localStorage.setItem('nutrion_user', JSON.stringify(updated));
      // Đồng bộ hồ sơ chi tiết lên Google Sheets
      syncToCloud('saveProfile', updated);
    }
  };

  const handleBookingSuccess = (booking: Booking) => {
    const newBookings = [booking, ...bookings];
    saveBookings(newBookings);

    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'Đặt lịch thành công!',
      message: `Bạn đã đăng ký tư vấn với ${booking.expertName} vào ${booking.time} - ${booking.date}.`,
      timestamp: new Date(),
      isRead: false,
      type: 'success'
    };
    saveNotifs([newNotif, ...notifications]);

    // Đồng bộ lịch hẹn lên Google Sheets
    syncToCloud('saveBooking', { ...booking, userPhone: user?.phone });
  };

  const handleMarkAsRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, isRead: true } : n);
    saveNotifs(updated);
  };

  const handleLogout = () => {
    if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
      localStorage.removeItem('nutrion_user');
      setUser(null);
      setStep('auth');
      setActiveTab('home');
    }
  };

  if (step === 'auth') return <Login onSuccess={handleLoginSuccess} />;
  if (step === 'onboarding') return <Onboarding onComplete={handleOnboardingComplete} />;

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home user={user!} onStartBooking={() => setStep('booking')} onNavigate={setActiveTab} onOpenArticle={() => setStep('article')} />;
      case 'history': return <HistoryView bookings={bookings} />;
      case 'health': return <HealthResultView user={user!} />;
      case 'support': return <SupportView />;
      case 'notif': return <Notifications notifications={notifications} onMarkAsRead={handleMarkAsRead} />;
      case 'profile': return <Profile user={user!} onLogout={handleLogout} />;
      case 'features': return (
        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">Chức năng</h2>
          <button onClick={() => setStep('booking')} className="w-full p-4 bg-orange-50 border border-orange-200 rounded-2xl flex items-center justify-between mb-4 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 text-left">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white"><LayoutGrid size={24} /></div>
              <div><p className="font-bold text-slate-800">Đặt lịch tư vấn</p><p className="text-xs text-slate-500">Đặt lịch ngay với chuyên gia</p></div>
            </div>
          </button>
        </div>
      );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <main className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative overflow-hidden flex flex-col">
        {step === 'booking' ? (
          <BookingFlow 
            user={user!} 
            onBack={() => setStep('main')} 
            onUpdateProfile={handleDetailedProfileComplete}
            onBookingSuccess={handleBookingSuccess}
          />
        ) : step === 'article' ? (
          <div className="flex-grow overflow-y-auto no-scrollbar">
            <ArticleDetail onBack={() => setStep('main')} />
          </div>
        ) : (
          <div className="flex-grow overflow-y-auto no-scrollbar">
            {renderContent()}
          </div>
        )}

        {/* Bottom Nav */}
        {(step === 'main' || activeTab !== 'home') && step !== 'booking' && step !== 'article' && (
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-100 flex justify-around items-center h-16 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
            <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center transition-colors ${activeTab === 'home' ? 'text-orange-500' : 'text-slate-400'}`}>
              <HomeIcon size={20} />
              <span className="text-[10px] mt-1 font-bold">Trang chủ</span>
            </button>
            <button onClick={() => setActiveTab('notif')} className={`flex flex-col items-center transition-colors relative ${activeTab === 'notif' ? 'text-orange-500' : 'text-slate-400'}`}>
              <Bell size={20} />
              {notifications.some(n => !n.isRead) && <span className="absolute top-0 right-1 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>}
              <span className="text-[10px] mt-1 font-bold">Thông báo</span>
            </button>
            <button onClick={() => setActiveTab('features')} className={`flex flex-col items-center transition-colors ${activeTab === 'features' ? 'text-orange-500' : 'text-slate-400'}`}>
              <LayoutGrid size={20} />
              <span className="text-[10px] mt-1 font-bold">Chức năng</span>
            </button>
            <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center transition-colors ${activeTab === 'profile' ? 'text-orange-500' : 'text-slate-400'}`}>
              <UserIcon size={20} />
              <span className="text-[10px] mt-1 font-bold">Hồ sơ</span>
            </button>
          </nav>
        )}
      </main>
    </div>
  );
};

export default App;
