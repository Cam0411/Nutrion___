
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "w-24 h-24", showText = true }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Cam Body */}
        <circle cx="100" cy="110" r="65" fill="#FF7A20" />
        
        {/* Leaf on top */}
        <path d="M100 45C100 45 115 35 115 25C115 15 105 10 100 20C95 10 85 15 85 25C85 35 100 45 100 45Z" fill="#22C55E" />
        <path d="M100 45V30" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />

        {/* Eyes */}
        <circle cx="85" cy="100" r="4" fill="black" />
        <circle cx="115" cy="100" r="4" fill="black" />

        {/* Smile */}
        <path d="M80 120C80 120 100 140 120 120" stroke="black" strokeWidth="4" strokeLinecap="round" />

        {/* Arms - Raised */}
        <path d="M55 90C45 80 40 60 50 50M50 50L40 45M50 50L60 45M50 50L55 40" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M145 90C155 80 160 60 150 50M150 50L160 45M150 50L140 45M150 50L145 40" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Legs - Sitting */}
        <path d="M65 160C50 160 40 170 50 180C60 190 90 185 100 175" stroke="black" strokeWidth="3" strokeLinecap="round" fill="white" />
        <path d="M135 160C150 160 160 170 150 180C140 190 110 185 100 175" stroke="black" strokeWidth="3" strokeLinecap="round" fill="white" />
      </svg>
      
      {showText && (
        <div className="text-center mt-2">
          <h1 className="text-2xl font-black text-slate-800 tracking-[-0.05em] leading-none uppercase" style={{ fontFamily: 'Plus Jakarta Sans' }}>
            Nutr<span className="text-orange-500">i</span>on
          </h1>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Counselling</p>
        </div>
      )}
    </div>
  );
};

export default Logo;
