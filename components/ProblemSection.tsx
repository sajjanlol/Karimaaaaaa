
import React from 'react';
import { AlertCircle, UserCheck, Clock, ShieldAlert } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const problems = [
    { title: "Verification Lag", text: "Finding someone you can trust with your health or home shouldn't take weeks.", icon: <ShieldAlert className="text-red-500" /> },
    { title: "Inconsistent Quality", text: "Traditional agencies often swap staff, leading to a lack of continuity in care.", icon: <UserCheck className="text-amber-500" /> },
    { title: "Last Minute Crisis", text: "Emergencies don't follow a schedule. Reliable care should be available 24/7.", icon: <Clock className="text-blue-500" /> }
  ];

  return (
    <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-brand font-black uppercase tracking-widest text-sm">The Care Gap</span>
            <h2 className="text-5xl md:text-6xl font-black mt-4 mb-8 leading-[0.9]">SUPPORT <br/> WITHOUT <br/> COMPROMISE.</h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-md">
              The caregiving industry is broken. We’re fixing it with <span className="text-white font-bold underline decoration-brand underline-offset-4">radical transparency</span> and <span className="text-white font-bold underline decoration-brand underline-offset-4">real-time matching</span>.
            </p>
            
            <div className="space-y-8">
              {problems.map((item, i) => (
                <div key={i} className="flex items-start space-x-6 group">
                  <div className="mt-1 bg-white/5 p-4 rounded-2xl group-hover:bg-white/10 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-black mb-1">{item.title}</h4>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative lg:h-[600px]">
            <div className="absolute top-0 right-0 w-full h-full bg-brand/10 rounded-[4rem] -rotate-3 blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800" 
              className="rounded-[4rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 h-full w-full object-cover relative z-10"
              alt="Professional Care"
            />
            <div className="absolute -bottom-10 -left-10 bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-2xl z-20 max-w-xs">
              <p className="text-gray-900 dark:text-white font-black text-lg italic leading-tight mb-4">
                "We don't just find help; we find the right help."
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-brand"></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Founder, Karima</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
