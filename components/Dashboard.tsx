
import React, { useState, useEffect, useMemo } from 'react';
/* Fixed: Meal and ActivityLevel are now exported from types */
import { UserProfile, Meal, ActivityLevel } from '../types';
/* Fixed: DIET_DESCRIPTIONS is now exported from constants */
import { GOAL_LABELS, DIET_DESCRIPTIONS } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { getMealPlanAction } from '../services/geminiService';
import { Loader2, Flame, Beef, Wheat, Droplets, RefreshCw } from 'lucide-react';

interface Props {
  profile: UserProfile;
}

const Dashboard: React.FC<Props> = ({ profile }) => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loadingMeals, setLoadingMeals] = useState(false);

  // BMR & TDEE Calculation (Simplified Harris-Benedict)
  const stats = useMemo(() => {
    /* Fixed: profile.age and profile.goal now exist after updating UserProfile interface */
    const { weight, height, age, gender, activityLevel } = profile;
    let bmr = 0;
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }

    const activityMultipliers: Record<ActivityLevel, number> = {
      [ActivityLevel.SEDENTARY]: 1.2,
      [ActivityLevel.LIGHTLY_ACTIVE]: 1.375,
      [ActivityLevel.MODERATELY_ACTIVE]: 1.55,
      [ActivityLevel.VERY_ACTIVE]: 1.725
    };

    const tdee = bmr * activityMultipliers[activityLevel];
    
    // Target calories based on goal
    let targetCals = tdee;
    if (profile.goal === 'WEIGHT_LOSS') targetCals -= 500;
    if (profile.goal === 'WEIGHT_GAIN' || profile.goal === 'MUSCLE_GAIN') targetCals += 300;

    return {
      tdee: Math.round(tdee),
      target: Math.round(targetCals),
      bmi: Number((weight / ((height / 100) ** 2)).toFixed(1))
    };
  }, [profile]);

  const macroData = [
    { name: 'Protein', value: 30, color: '#10b981' },
    { name: 'Carbs', value: 45, color: '#3b82f6' },
    { name: 'Fat', value: 25, color: '#f59e0b' },
  ];

  const fetchMeals = async () => {
    setLoadingMeals(true);
    const result = await getMealPlanAction(profile);
    if (result && result.length > 0) {
      setMeals(result);
    }
    setLoadingMeals(false);
  };

  useEffect(() => {
    fetchMeals();
  }, [profile]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome & BMI Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Chào mừng, {profile.name}! 👋</h1>
          <p className="text-slate-500 mt-1">Hôm nay chúng ta sẽ tiếp tục lộ trình: <span className="font-semibold text-emerald-600">{GOAL_LABELS[profile.goal]}</span></p>
        </div>
        <div className="flex gap-2">
          <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex items-center gap-3">
             <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
               <span className="font-bold">{stats.bmi}</span>
             </div>
             <div>
               <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Chỉ số BMI</p>
               <p className="text-sm font-semibold text-slate-700">
                  {stats.bmi < 18.5 ? 'Gầy' : stats.bmi < 25 ? 'Bình thường' : 'Thừa cân'}
               </p>
             </div>
          </div>
        </div>
      </header>

      {/* Overview Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-3xl text-white shadow-lg shadow-emerald-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/20 rounded-lg"><Flame size={20} /></div>
            <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded">Daily Goal</span>
          </div>
          <p className="text-3xl font-bold">{stats.target}</p>
          <p className="text-sm opacity-80 mt-1">Calories mục tiêu (kcal)</p>
          <div className="mt-4 h-1 bg-white/30 rounded-full overflow-hidden">
            <div className="h-full bg-white w-2/3"></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
          <div className="w-24 h-24 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={macroData} innerRadius={30} outerRadius={40} paddingAngle={5} dataKey="value">
                  {macroData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 flex-grow">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1"><Beef size={12} className="text-emerald-500" /> Protein</span>
              <span className="font-bold">30%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1"><Wheat size={12} className="text-blue-500" /> Carbs</span>
              <span className="font-bold">45%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1"><Droplets size={12} className="text-amber-500" /> Fat</span>
              <span className="font-bold">25%</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
           <h3 className="font-bold text-slate-800 mb-2">Lời khuyên chuyên gia</h3>
           <p className="text-sm text-slate-600 leading-relaxed italic">
             "{DIET_DESCRIPTIONS[profile.goal]}"
           </p>
        </div>
      </section>

      {/* Meal Plan Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">Thực đơn gợi ý hôm nay</h2>
          <button 
            onClick={fetchMeals}
            disabled={loadingMeals}
            className="flex items-center gap-2 text-sm text-emerald-600 font-semibold hover:text-emerald-700 transition-colors disabled:opacity-50"
          >
            {loadingMeals ? <Loader2 className="animate-spin" size={16} /> : <RefreshCw size={16} />}
            Đổi thực đơn
          </button>
        </div>

        {loadingMeals ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-slate-100 animate-pulse h-48 rounded-2xl"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <div key={meal.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex justify-between items-start mb-3">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                    meal.type === 'breakfast' ? 'bg-amber-100 text-amber-700' :
                    meal.type === 'lunch' ? 'bg-emerald-100 text-emerald-700' :
                    meal.type === 'dinner' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {meal.type === 'breakfast' ? 'Sáng' : meal.type === 'lunch' ? 'Trưa' : meal.type === 'dinner' ? 'Tối' : 'Phụ'}
                  </span>
                  <span className="text-xs font-bold text-slate-400">{meal.calories} kcal</span>
                </div>
                <h3 className="font-bold text-slate-800 mb-1 group-hover:text-emerald-600 transition-colors">{meal.name}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-4">{meal.description}</p>
                <div className="grid grid-cols-3 gap-2 border-t border-slate-50 pt-3 text-[10px] font-bold">
                  <div className="text-center">
                    <p className="text-slate-400">P</p>
                    <p className="text-emerald-600">{meal.protein}g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-400">C</p>
                    <p className="text-blue-600">{meal.carbs}g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-400">F</p>
                    <p className="text-amber-600">{meal.fat}g</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
