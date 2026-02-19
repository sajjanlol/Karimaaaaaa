
import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onSignupRedirect: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onSignupRedirect }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Simulation: Check if user exists in localStorage
    const storedUsers = JSON.parse(localStorage.getItem('karima_all_users') || '[]');
    const user = storedUsers.find((u: any) => u.email === email && u.password === password);

    if (user) {
      onLogin(user);
    } else {
      // Allow demo login if empty
      if (email === 'admin@karima.com' && password === 'password') {
        onLogin({
          id: 'u1',
          name: 'Abhishek Kumar',
          email: 'admin@karima.com',
          mobile: '+91 9876543210',
          address: 'Indiranagar, Bangalore, KA, India',
          joinedDate: new Date().toISOString(),
          savedAddresses: [{ id: 'a1', label: 'Home', fullAddress: 'Indiranagar, Bangalore' }],
          paymentMethods: [{ id: 'p1', type: 'visa', last4: '4242', expiry: '12/26' }]
        });
      } else {
        setError('Invalid email or password. Try admin@karima.com / password');
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 transition-colors">
      <div className="bg-white dark:bg-gray-900 w-full max-w-md rounded-[2.5rem] shadow-2xl dark:shadow-black/50 p-10 border border-gray-100 dark:border-gray-800">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-brand rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Lock size={32} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Welcome Back</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Please enter your details to login</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-2xl flex items-center space-x-3 text-red-600 dark:text-red-400 text-sm font-bold">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest px-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 dark:text-gray-600" size={20} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold dark:text-white focus:ring-2 ring-brand/10 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest px-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 dark:text-gray-600" size={20} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold dark:text-white focus:ring-2 ring-brand/10 transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-xs font-black text-brand uppercase tracking-widest hover:underline">Forgot Password?</button>
          </div>

          <button 
            type="submit"
            className="w-full bg-brand text-white py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-blue-100 dark:shadow-blue-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3"
          >
            <span>Login Now</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            Don't have an account? {' '}
            <button 
              onClick={onSignupRedirect}
              className="text-brand font-black hover:underline"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
