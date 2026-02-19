
import React, { useState } from 'react';
import { X, AlertTriangle, CreditCard, Wallet, ChevronRight } from 'lucide-react';
import { Booking } from '../types';

interface CancellationModalProps {
  booking: Booking;
  onClose: () => void;
  onConfirm: (bookingId: string, refundMethod: string) => void;
}

export const CancellationModal: React.FC<CancellationModalProps> = ({ booking, onClose, onConfirm }) => {
  const [refundMethod, setRefundMethod] = useState<string>('original');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tight">Cancel Request</h3>
            <p className="text-sm text-gray-500 font-medium">Booking #{booking.id}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} className="text-gray-400" />
          </button>
        </div>

        <div className="p-8">
          <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-2xl mb-8 border border-amber-100">
            <div className="bg-white p-2 rounded-xl text-amber-600 shadow-sm shrink-0">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="font-bold text-amber-900">Refund Eligibility</p>
              <p className="text-sm text-amber-800/80 font-medium">
                You are eligible for a <span className="font-black">100% refund</span> of ${booking.totalPrice} if cancelled now.
              </p>
            </div>
          </div>

          <label className="block text-sm font-black text-gray-700 uppercase tracking-wider mb-4">Choose Refund Method</label>
          <div className="space-y-3">
            <button
              onClick={() => setRefundMethod('original')}
              className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all text-left group ${
                refundMethod === 'original' ? 'border-brand bg-blue-50/50 ring-4 ring-blue-100' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${refundMethod === 'original' ? 'bg-brand text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <CreditCard size={20} />
                </div>
                <div>
                  <p className="font-black text-gray-900">Original Payment Method</p>
                  <p className="text-xs text-gray-500 font-medium">Expected in 3-5 business days</p>
                </div>
              </div>
              <ChevronRight size={18} className={refundMethod === 'original' ? 'text-brand' : 'text-gray-300'} />
            </button>

            <button
              onClick={() => setRefundMethod('wallet')}
              className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all text-left group ${
                refundMethod === 'wallet' ? 'border-brand bg-blue-50/50 ring-4 ring-blue-100' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${refundMethod === 'wallet' ? 'bg-brand text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <Wallet size={20} />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-black text-gray-900">Karima Wallet</p>
                    <span className="bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5 rounded font-black uppercase">Instant</span>
                  </div>
                  <p className="text-xs text-gray-500 font-medium">Store credit for your next booking</p>
                </div>
              </div>
              <ChevronRight size={18} className={refundMethod === 'wallet' ? 'text-brand' : 'text-gray-300'} />
            </button>
          </div>

          <div className="mt-8 space-y-3">
            <button 
              onClick={() => onConfirm(booking.id, refundMethod)}
              className="w-full py-4 bg-red-500 text-white rounded-2xl font-black text-lg hover:bg-red-600 transition-all shadow-lg shadow-red-100"
            >
              Confirm Cancellation
            </button>
            <button 
              onClick={onClose}
              className="w-full py-3 text-gray-500 font-bold hover:text-gray-700 transition-colors"
            >
              Keep My Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
