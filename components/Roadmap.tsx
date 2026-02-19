
import React from 'react';
import { Target, TrendingUp, Sparkles } from 'lucide-react';

export const Roadmap: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-black text-brand uppercase tracking-widest mb-3">Roadmap</h2>
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">THE FUTURE OF CARE</h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="relative p-10 bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 group hover:-translate-y-2 transition-transform">
            <div className="bg-blue-100 dark:bg-blue-900/20 text-brand w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <Target size={32} />
            </div>
            <h4 className="text-2xl font-black mb-6 tracking-tight text-gray-900 dark:text-white">Phase 1: Scale</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 font-medium">
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 flex-shrink-0"></span>
                <span>Onboard 5000+ certified care professionals</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 flex-shrink-0"></span>
                <span>Partner with top health insurance providers</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 flex-shrink-0"></span>
                <span>Standardize care quality certifications</span>
              </li>
            </ul>
          </div>

          <div className="relative p-10 bg-brand rounded-[2.5rem] shadow-2xl shadow-blue-200 dark:shadow-blue-900/40 text-white group hover:-translate-y-2 transition-transform">
            <div className="bg-white/20 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <TrendingUp size={32} />
            </div>
            <h4 className="text-2xl font-black mb-6 tracking-tight">Phase 2: Innovation</h4>
            <ul className="space-y-4 text-blue-50 font-medium">
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0"></span>
                <span>AI-driven specialized matching engine</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0"></span>
                <span>24/7 Virtual physician consultation</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0"></span>
                <span>Integrated health tracking dashboard</span>
              </li>
            </ul>
          </div>

          <div className="relative p-10 bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 group hover:-translate-y-2 transition-transform">
            <div className="bg-amber-100 dark:bg-amber-900/20 text-amber-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <Sparkles size={32} />
            </div>
            <h4 className="text-2xl font-black mb-6 tracking-tight text-gray-900 dark:text-white">Phase 3: Impact</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 font-medium">
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0"></span>
                <span>Global expansion to primary markets</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0"></span>
                <span>Specialized mobility & transport network</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0"></span>
                <span>Leader in ethical caregiving standards</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
