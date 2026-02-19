
import React from 'react';
import { Star, ShieldCheck, Zap, Heart } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <div className="bg-white dark:bg-gray-950 pt-10 pb-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-full mb-6 border border-blue-100 dark:border-blue-800">
                <Heart size={16} className="text-brand" fill="currentColor" />
                <span className="text-xs font-black text-brand uppercase tracking-widest">Premium Human Care</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] text-gray-900 dark:text-white mb-6">
                HUMAN CARE. <br/> 
                <span className="text-brand">EXPERTLY</span> <br/>
                DELIVERED.
              </h1>
              <p className="text-lg text-gray-500 dark:text-gray-400 font-medium max-w-lg leading-relaxed">
                Specialized companionship, medical assistance, and daily support for whoever needs it most. We connect you with verified professionals who provide care with dignity.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onBookClick}
                className="bg-brand text-white px-10 py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-blue-200 dark:shadow-blue-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3"
              >
                <span>Book a Caregiver</span>
                <Zap size={22} fill="currentColor" />
              </button>
              
              <div className="flex items-center space-x-4 px-6 py-4 bg-gray-50 dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=careexpert${i}`} className="w-10 h-10 rounded-full border-4 border-white dark:border-gray-950 object-cover" />
                  ))}
                </div>
                <div>
                  <div className="flex items-center text-amber-500">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-black ml-1 text-gray-900 dark:text-white">4.9/5</span>
                  </div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mt-1">15k+ Success Stories</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2 text-green-600 font-black">
                <ShieldCheck size={18} />
                <span>CERTIFIED PROFESSIONALS</span>
              </div>
              <div className="h-4 w-[1px] bg-gray-200 dark:bg-gray-800"></div>
              <div className="flex items-center space-x-2 text-gray-900 dark:text-gray-300 font-black">
                <span className="text-brand">⚡</span>
                <span>ON-DEMAND ACCESS</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400" 
                  className="rounded-[3rem] shadow-xl grayscale hover:grayscale-0 transition-all duration-700 h-72 w-full object-cover" 
                  alt="Professional medical care"
                />
                <img 
                  src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400" 
                  className="rounded-[3rem] shadow-xl grayscale hover:grayscale-0 transition-all duration-700 h-44 w-full object-cover" 
                  alt="Compassionate support"
                />
              </div>
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=400" 
                  className="rounded-[3rem] shadow-xl grayscale hover:grayscale-0 transition-all duration-700 h-52 w-full object-cover" 
                  alt="Caregiver in action"
                />
                <div className="bg-brand aspect-square rounded-[3rem] flex flex-col items-center justify-center text-white p-8 text-center">
                  <span className="text-4xl mb-2">🤝</span>
                  <p className="text-xl font-black tracking-tighter leading-none">
                    DEDICATED <br/> TO <br/> CARE.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
