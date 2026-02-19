
import React from 'react';
import { MapPin, User as UserIcon, Wallet as WalletIcon, ChevronDown, LayoutDashboard, Compass, LogIn, Sun, Moon } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  onNavigate: (page: 'landing' | 'dashboard' | 'wallet' | 'map' | 'login' | 'signup' | 'profile') => void;
  activePage: string;
  currentUser: User | null;
  onBookClick: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage, currentUser, onBookClick, theme, onToggleTheme }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Brand & Location */}
          <div className="flex items-center space-x-8">
            <div 
              className="flex items-center space-x-2 cursor-pointer group" 
              onClick={() => onNavigate('landing')}
            >
              <div className="w-10 h-10 bg-brand rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/40 group-hover:rotate-6 transition-transform">
                <span className="font-black text-xl italic">K</span>
              </div>
              <span className="text-2xl font-black tracking-tighter text-brand">KARIMA</span>
            </div>

            <div className="hidden lg:flex items-center space-x-2 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl cursor-pointer transition-colors group">
              <MapPin size={18} className="text-brand" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 leading-none">Your Location</span>
                <div className="flex items-center">
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-200 truncate max-w-[150px]">Current Location</span>
                  <ChevronDown size={14} className="ml-1 text-gray-400 group-hover:translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-2 md:space-x-6">
            <button 
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-brand transition-all"
              title="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <button 
              onClick={() => onNavigate('map')}
              className={`hidden sm:flex flex-col items-center space-y-1 px-3 py-1 rounded-xl transition-all ${activePage === 'map' ? 'text-brand' : 'text-gray-500 dark:text-gray-400 hover:text-brand'}`}
            >
              <Compass size={22} strokeWidth={activePage === 'map' ? 2.5 : 2} />
              <span className="text-[10px] font-black uppercase tracking-tighter">Explore</span>
            </button>

            <button 
              onClick={() => onNavigate('dashboard')}
              className={`flex flex-col items-center space-y-1 px-3 py-1 rounded-xl transition-all ${activePage === 'dashboard' ? 'text-brand' : 'text-gray-500 dark:text-gray-400 hover:text-brand'}`}
            >
              <LayoutDashboard size={22} strokeWidth={activePage === 'dashboard' ? 2.5 : 2} />
              <span className="text-[10px] font-black uppercase tracking-tighter">Orders</span>
            </button>

            <button 
              onClick={() => onNavigate('wallet')}
              className={`hidden sm:flex flex-col items-center space-y-1 px-3 py-1 rounded-xl transition-all ${activePage === 'wallet' ? 'text-brand' : 'text-gray-500 dark:text-gray-400 hover:text-brand'}`}
            >
              <WalletIcon size={22} strokeWidth={activePage === 'wallet' ? 2.5 : 2} />
              <span className="text-[10px] font-black uppercase tracking-tighter">Wallet</span>
            </button>

            <div className="h-8 w-[1px] bg-gray-100 dark:bg-gray-800 mx-2 hidden md:block"></div>

            {currentUser ? (
              <button 
                onClick={() => onNavigate('profile')}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-black text-sm transition-all shadow-lg ${
                  activePage === 'profile' ? 'bg-brand text-white' : 'bg-gray-900 dark:bg-gray-700 text-white hover:bg-gray-800'
                }`}
              >
                {currentUser.profileImage ? (
                  <img src={currentUser.profileImage} className="w-5 h-5 rounded-full object-cover" alt="Profile" />
                ) : (
                  <UserIcon size={18} />
                )}
                <span className="hidden md:inline">{currentUser.name.split(' ')[0]}</span>
              </button>
            ) : (
              <button 
                onClick={() => onNavigate('login')}
                className="flex items-center space-x-2 bg-brand text-white px-5 py-2.5 rounded-2xl font-black text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-blue-900/40"
              >
                <LogIn size={18} />
                <span>Login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
