
import React from 'react';
import { Booking } from '../types';
import { Calendar, Clock, CreditCard, Star, UserCheck, Plus, XCircle } from 'lucide-react';

interface DashboardProps {
  bookings: Booking[];
  onNewBooking: () => void;
  onCancelBooking: (booking: Booking) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ bookings, onNewBooking, onCancelBooking }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">MY DASHBOARD</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Welcome back! Manage your caregiving requests.</p>
        </div>
        <button 
          onClick={onNewBooking}
          className="bg-brand text-white px-6 py-3 rounded-2xl font-black flex items-center space-x-2 shadow-lg shadow-blue-200 dark:shadow-blue-900/20 hover:scale-105 transition-transform"
        >
          <Plus size={20} />
          <span>New Booking</span>
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center space-x-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 text-brand p-4 rounded-2xl">
            <Calendar size={32} />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-black uppercase tracking-wider">Total Bookings</p>
            <p className="text-3xl font-black text-gray-900 dark:text-white">{bookings.length}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center space-x-6">
          <div className="bg-green-50 dark:bg-green-900/20 text-green-600 p-4 rounded-2xl">
            <Clock size={32} />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-black uppercase tracking-wider">Hours Managed</p>
            <p className="text-3xl font-black text-gray-900 dark:text-white">{bookings.reduce((acc, b) => acc + b.durationHours, 0)}h</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center space-x-6">
          <div className="bg-amber-50 dark:bg-amber-900/20 text-amber-600 p-4 rounded-2xl">
            <CreditCard size={32} />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-black uppercase tracking-wider">Total Invested</p>
            <p className="text-3xl font-black text-gray-900 dark:text-white">${bookings.reduce((acc, b) => acc + b.totalPrice, 0)}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 dark:border-gray-800">
          <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">Active & Recent Bookings</h3>
        </div>
        {bookings.length === 0 ? (
          <div className="p-20 text-center">
            <div className="inline-flex bg-gray-50 dark:bg-gray-800 p-6 rounded-full text-gray-300 dark:text-gray-700 mb-6">
                <Star size={48} />
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-bold text-lg">No bookings yet. Start your journey with Karima.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 dark:bg-gray-800/50">
                  <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Caregiver</th>
                  <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Service</th>
                  <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Duration</th>
                  <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Price</th>
                  <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50/30 dark:hover:bg-gray-800/30 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-3">
                        <img src={booking.caregiver?.imageUrl} className="w-10 h-10 rounded-lg object-cover grayscale" />
                        <div>
                          <p className="font-bold text-gray-900 dark:text-gray-200">{booking.caregiver?.name}</p>
                          <div className="flex items-center text-xs text-brand font-bold uppercase">
                            <UserCheck size={12} className="mr-1" />
                            <span>Verified</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                       <span className="bg-blue-50 dark:bg-blue-900/30 text-brand px-3 py-1 rounded-full text-xs font-black uppercase">{booking.serviceType}</span>
                    </td>
                    <td className="px-8 py-6 font-bold text-gray-600 dark:text-gray-400">{booking.durationHours} hours</td>
                    <td className="px-8 py-6 font-black text-gray-900 dark:text-white">${booking.totalPrice}</td>
                    <td className="px-8 py-6">
                      <span className={`flex items-center space-x-1.5 font-bold text-sm ${booking.status === 'cancelled' ? 'text-gray-400' : 'text-green-600'}`}>
                        {booking.status !== 'cancelled' && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>}
                        <span>{booking.status.toUpperCase()}</span>
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      {booking.status === 'confirmed' && (
                        <button 
                          onClick={() => onCancelBooking(booking)}
                          className="flex items-center space-x-1 text-red-500 hover:text-red-700 font-bold transition-colors group"
                        >
                          <XCircle size={18} className="group-hover:scale-110 transition-transform" />
                          <span>Cancel</span>
                        </button>
                      )}
                      {booking.status === 'cancelled' && (
                        <span className="text-xs text-gray-300 dark:text-gray-700 italic font-medium">Refund processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
