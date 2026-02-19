
import React, { useState } from 'react';
import { Wallet as WalletIcon, Plus, ArrowUpRight, ArrowDownLeft, History, CreditCard } from 'lucide-react';
import { Transaction } from '../types';

interface WalletProps {
  balance: number;
  transactions: Transaction[];
  onAddFunds: (amount: number) => void;
}

export const Wallet: React.FC<WalletProps> = ({ balance, transactions, onAddFunds }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!isNaN(val) && val > 0) {
      onAddFunds(val);
      setIsAdding(false);
      setAmount('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Balance Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-brand rounded-[2.5rem] p-8 text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-8 opacity-80">
                <WalletIcon size={24} />
                <span className="font-black uppercase tracking-widest text-xs">Total Balance</span>
              </div>
              <h2 className="text-5xl font-black tracking-tighter mb-8">${balance.toFixed(2)}</h2>
              <button 
                onClick={() => setIsAdding(true)}
                className="w-full bg-white text-brand py-4 rounded-2xl font-black flex items-center justify-center space-x-2 hover:bg-blue-50 transition-colors"
              >
                <Plus size={20} />
                <span>Add Money</span>
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
             <div className="flex items-center space-x-3 mb-4 text-gray-400">
                <CreditCard size={18} />
                <span className="text-xs font-black uppercase tracking-widest">Active Card</span>
             </div>
             <p className="text-gray-900 font-black tracking-widest">•••• •••• •••• 4242</p>
             <p className="text-xs text-gray-400 font-bold mt-1">Expires 12/26</p>
          </div>
        </div>

        {/* Transactions List */}
        <div className="md:col-span-2">
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm h-full">
            <div className="flex items-center justify-between mb-8">
               <div className="flex items-center space-x-3">
                  <div className="p-3 bg-gray-50 rounded-xl text-gray-400">
                    <History size={20} />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight uppercase">Activity</h3>
               </div>
            </div>

            <div className="space-y-6">
              {transactions.length === 0 ? (
                <div className="py-20 text-center text-gray-400 font-bold">
                  No recent transactions
                </div>
              ) : (
                transactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors group">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl ${
                        t.type === 'refund' || t.type === 'topup' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {t.type === 'refund' || t.type === 'topup' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                      </div>
                      <div>
                        <p className="font-black text-gray-900 leading-none mb-1">{t.description}</p>
                        <p className="text-xs text-gray-400 font-bold">{t.date.toLocaleDateString()} • {t.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                    <p className={`font-black text-lg ${
                      t.type === 'refund' || t.type === 'topup' ? 'text-green-600' : 'text-gray-900'
                    }`}>
                      {t.type === 'refund' || t.type === 'topup' ? '+' : '-'}${t.amount.toFixed(2)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in duration-200">
            <h3 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">Add Money</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-xl text-gray-400">$</span>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-brand focus:bg-white rounded-2xl outline-none font-black text-2xl transition-all"
                    autoFocus
                  />
                </div>
              </div>
              <div className="flex space-x-4">
                <button 
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="flex-1 py-4 font-bold text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-brand text-white py-4 rounded-2xl font-black shadow-lg shadow-blue-100 hover-bg-brand transition-all"
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
