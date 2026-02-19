
import React from 'react';
import { ShieldCheck, Heart, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center text-white font-bold text-xl">K</div>
              <span className="text-2xl font-black tracking-tighter text-brand">KARIMA</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-medium max-w-sm mb-8">
              Professional human caregiving services. We bridge the gap between busy lives and the dedicated support your family deserves.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-gray-50 dark:bg-gray-900 text-gray-400 hover:text-brand hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all"><Twitter size={20} /></button>
              <button className="p-2 bg-gray-50 dark:bg-gray-900 text-gray-400 hover:text-brand hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all"><Linkedin size={20} /></button>
              <button className="p-2 bg-gray-50 dark:bg-gray-900 text-gray-400 hover:text-brand hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all"><Github size={20} /></button>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest mb-6">Specialized Care</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 font-bold text-sm">
              <li className="hover:text-brand cursor-pointer">Personal Support</li>
              <li className="hover:text-brand cursor-pointer">Post-Op Recovery</li>
              <li className="hover:text-brand cursor-pointer">Medical Escort</li>
              <li className="hover:text-brand cursor-pointer">Nursing Support</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 font-bold text-sm">
              <li className="hover:text-brand cursor-pointer">Our Vision</li>
              <li className="hover:text-brand cursor-pointer">Join as Expert</li>
              <li className="hover:text-brand cursor-pointer">Safety Guidelines</li>
              <li className="hover:text-brand cursor-pointer">Contact Us</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-50 dark:border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-400">
          <p>© 2024 Karima Platforms. Dedicated to Premium Human Care.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
             <div className="flex items-center space-x-1.5 text-brand">
               <ShieldCheck size={16} />
               <span>ISO 27001 Certified</span>
             </div>
             <div className="flex items-center space-x-1.5 text-brand">
               <Heart size={16} />
               <span>Family First</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
