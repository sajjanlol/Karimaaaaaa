
import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Search, ChevronRight, CreditCard, QrCode, Banknote, CheckCircle2, ShieldCheck, ArrowLeft, UserCheck, HeartPulse, UserCircle, Zap } from 'lucide-react';
import { ServiceCategory, Booking, Caregiver } from '../types';

interface BookingModalProps {
  initialCategory: ServiceCategory | null;
  onClose: () => void;
  onConfirm: (booking: Booking) => void;
}

const MOCK_CAREGIVERS: Caregiver[] = [
  { id: '1', name: 'Dr. Sarah J.', rating: 4.9, experienceYears: 12, specialties: ['Intensive Care', 'Post-Op Support'], hourlyRate: 55, imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200', verified: true },
  { id: '2', name: 'Mark Wilson', rating: 4.8, experienceYears: 8, specialties: ['Mobility Assistance', 'Personal Care'], hourlyRate: 35, imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', verified: true },
  { id: '3', name: 'Emily Chen', rating: 5.0, experienceYears: 6, specialties: ['Companion Care', 'Art Therapy'], hourlyRate: 30, imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200', verified: true },
];

type PaymentMethod = 'upi' | 'card' | 'offline';

export const BookingModal: React.FC<BookingModalProps> = ({ initialCategory, onClose, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<ServiceCategory>(initialCategory || ServiceCategory.PERSONAL_CARE);
  const [duration, setDuration] = useState(4);
  const [selectedCaregiver, setSelectedCaregiver] = useState<Caregiver | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNextStep = () => setStep(prev => prev + 1);
  const handlePrevStep = () => setStep(prev => prev - 1);

  const confirmBooking = () => {
    if (!selectedCaregiver) return;
    setIsProcessing(true);
    
    setTimeout(() => {
      const booking: Booking = {
        id: Math.random().toString(36).substr(2, 9),
        serviceType: category,
        startTime: new Date(),
        durationHours: duration,
        caregiver: selectedCaregiver,
        status: 'confirmed',
        // Use a fallback for hourlyRate to ensure arithmetic safety
        totalPrice: duration * (selectedCaregiver.hourlyRate || 0)
      };
      onConfirm(booking);
      setIsProcessing(false);
    }, 1500);
  };

  // Safe calculation for total amount with fallback for hourlyRate
  const totalAmount = (selectedCaregiver?.hourlyRate || 0) * duration;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/70 backdrop-blur-md">
      <div className="bg-white dark:bg-gray-900 w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 border border-white/10">
        <div className="px-10 py-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/30 dark:bg-gray-800/20">
          <div className="flex items-center space-x-4">
            {step > 1 && (
              <button 
                onClick={handlePrevStep}
                className="p-3 hover:bg-white dark:hover:bg-gray-700 rounded-2xl transition-all shadow-sm"
              >
                <ArrowLeft size={20} className="text-gray-400" />
              </button>
            )}
            <div>
              <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">New Request</h3>
              <p className="text-xs text-gray-400 font-black uppercase tracking-widest">Care Concierge • Step {step}/4</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 rounded-2xl transition-all">
            <X size={24} />
          </button>
        </div>

        <div className="p-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest mb-6">Which Care do you need?</label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: ServiceCategory.PERSONAL_CARE, icon: <UserCircle size={20}/> },
                    { id: ServiceCategory.COMPANIONSHIP, icon: <HeartPulse size={20}/> },
                    { id: ServiceCategory.NURSING_SUPPORT, icon: <UserCheck size={20}/> },
                    { id: ServiceCategory.RECOVERY_ASSIST, icon: <ShieldCheck size={20}/> }
                  ].map((catItem) => (
                    <button
                      key={catItem.id}
                      onClick={() => setCategory(catItem.id)}
                      className={`p-6 rounded-[2rem] border-2 text-left transition-all ${
                        category === catItem.id ? 'border-brand bg-blue-50/50 dark:bg-brand/10 ring-4 ring-brand/5' : 'border-gray-100 dark:border-gray-800 hover:border-gray-200'
                      }`}
                    >
                      <div className={`mb-4 w-10 h-10 rounded-xl flex items-center justify-center ${category === catItem.id ? 'bg-brand text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}>
                        {catItem.icon}
                      </div>
                      <span className={`block font-black text-sm tracking-tight ${category === catItem.id ? 'text-brand' : 'text-gray-500'}`}>{catItem.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest mb-6">Duration of Support</label>
                <div className="flex items-center space-x-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-3xl">
                  <div className="flex-grow space-y-4">
                    <input 
                      type="range" min="1" max="24" value={duration} 
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand"
                    />
                    <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase">
                      <span>1 Hour</span>
                      <span>12 Hours</span>
                      <span>24 Hours</span>
                    </div>
                  </div>
                  <div className="bg-brand text-white w-20 h-20 rounded-[2rem] flex flex-col items-center justify-center shadow-xl shadow-brand/20">
                    <span className="text-2xl font-black">{duration}</span>
                    <span className="text-[10px] font-bold uppercase">HRS</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleNextStep}
                className="w-full py-5 bg-brand text-white rounded-[2rem] font-black text-lg hover-bg-brand shadow-2xl shadow-brand/20 transition-all flex items-center justify-center space-x-2"
              >
                <span>Browse Specialists</span>
                <Search size={20} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <label className="block text-sm font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest mb-2">Available Experts Near You</label>
              <div className="space-y-4">
                {MOCK_CAREGIVERS.map((caregiver) => (
                  <button
                    key={caregiver.id}
                    onClick={() => setSelectedCaregiver(caregiver)}
                    className={`w-full flex items-center p-5 rounded-[2.5rem] border-2 transition-all text-left ${
                      selectedCaregiver?.id === caregiver.id ? 'border-brand bg-blue-50/50 dark:bg-brand/10' : 'border-gray-100 dark:border-gray-800 hover:border-gray-200'
                    }`}
                  >
                    <img src={caregiver.imageUrl} className="w-16 h-16 rounded-2xl object-cover grayscale mr-6 border-2 border-white shadow-sm" alt={caregiver.name} />
                    <div className="flex-grow">
                      <div className="flex items-center space-x-2">
                         <h4 className="font-black text-gray-900 dark:text-white">{caregiver.name}</h4>
                         <ShieldCheck size={14} className="text-brand" />
                      </div>
                      {/* Optional chaining for specialties array to avoid slice error if undefined */}
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-tight">{caregiver.specialties?.slice(0, 2).join(' • ')}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-xs font-black text-brand bg-white px-2 py-0.5 rounded-lg border border-brand/10">★ {caregiver.rating}</span>
                        <span className="text-gray-900 dark:text-gray-200 font-black text-sm">${caregiver.hourlyRate}/hr</span>
                      </div>
                    </div>
                    {selectedCaregiver?.id === caregiver.id && <div className="bg-brand w-6 h-6 rounded-full flex items-center justify-center text-white"><CheckCircle2 size={14}/></div>}
                  </button>
                ))}
              </div>

              <button 
                onClick={handleNextStep}
                disabled={!selectedCaregiver}
                className="w-full py-5 bg-brand disabled:bg-gray-200 dark:disabled:bg-gray-800 text-white rounded-[2rem] font-black text-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>Final Review</span>
                <ChevronRight size={20} />
              </button>
            </div>
          )}

          {step === 3 && selectedCaregiver && (
            <div className="space-y-8">
              <div className="bg-gray-900 text-white p-8 rounded-[3rem] space-y-6 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Zap size={100} fill="currentColor" />
                </div>
                <div className="relative z-10 flex flex-col items-center text-center">
                  <p className="text-xs font-black text-brand uppercase tracking-widest mb-2">Booking Summary</p>
                  <h4 className="text-2xl font-black mb-1">{category}</h4>
                  <p className="text-gray-400 text-xs uppercase font-bold tracking-widest">With {selectedCaregiver.name}</p>
                </div>
                
                <div className="h-[1px] bg-white/10"></div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-2xl text-center">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Duration</p>
                    <p className="text-xl font-black">{duration} Hours</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl text-center">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Total Price</p>
                    <p className="text-xl font-black text-brand">${totalAmount}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest px-2">Select Payment</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'upi', label: 'Instant UPI', icon: <QrCode size={18} /> },
                    { id: 'card', label: 'Credit Card', icon: <CreditCard size={18} /> },
                    { id: 'offline', label: 'Pay Afterward', icon: <Banknote size={18} /> },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                      className={`flex items-center p-5 rounded-3xl border-2 transition-all ${
                        paymentMethod === method.id 
                          ? 'border-brand bg-blue-50/50 dark:bg-brand/10' 
                          : 'border-gray-50 dark:border-gray-800'
                      }`}
                    >
                      <div className={`p-3 rounded-xl mr-4 ${paymentMethod === method.id ? 'bg-brand text-white shadow-lg shadow-brand/20' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}>
                        {method.icon}
                      </div>
                      <span className={`text-sm font-black ${paymentMethod === method.id ? 'text-brand' : 'text-gray-500'}`}>{method.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={paymentMethod === 'offline' ? confirmBooking : handleNextStep}
                disabled={isProcessing}
                className="w-full py-5 bg-brand text-white rounded-[2rem] font-black text-lg hover-bg-brand shadow-2xl shadow-brand/20 transition-all flex items-center justify-center"
              >
                {isProcessing ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : (paymentMethod === 'offline' ? 'Confirm Service' : 'Continue to Payment')}
              </button>
            </div>
          )}

          {step === 4 && selectedCaregiver && (
            <div className="space-y-8 text-center">
              {paymentMethod === 'upi' && (
                <div className="space-y-8">
                  <div className="bg-white dark:bg-white p-10 rounded-[4rem] shadow-2xl max-w-[280px] mx-auto border-8 border-gray-50 dark:border-gray-100">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=karima@upi&pn=Karima&am=${totalAmount}&cu=USD`} className="w-full aspect-square" alt="QR" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Scan & Pay ${totalAmount}</h4>
                    <p className="text-gray-400 font-bold mt-2">Open your preferred banking app</p>
                  </div>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="space-y-6 text-left">
                  <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand/20 rounded-full blur-3xl"></div>
                    <div className="flex justify-between items-start mb-12">
                      <CreditCard size={32} />
                      <span className="font-black italic text-2xl tracking-tighter">KARIMA</span>
                    </div>
                    <p className="text-2xl font-black tracking-[0.2em] mb-8">{cardDetails.number || '•••• •••• •••• ••••'}</p>
                    <div className="flex justify-between uppercase text-[10px] font-black opacity-60 tracking-widest">
                       <span>{cardDetails.name || 'CARD HOLDER'}</span>
                       <span>{cardDetails.expiry || 'MM/YY'}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      placeholder="NAME ON CARD" value={cardDetails.name}
                      onChange={e => setCardDetails({...cardDetails, name: e.target.value.toUpperCase()})}
                      className="col-span-2 bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl outline-none font-black text-sm border-2 border-transparent focus:border-brand/20 transition-all"
                    />
                    <input 
                      placeholder="CARD NUMBER" maxLength={16} value={cardDetails.number}
                      onChange={e => setCardDetails({...cardDetails, number: e.target.value})}
                      className="col-span-2 bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl outline-none font-black text-sm border-2 border-transparent focus:border-brand/20 transition-all"
                    />
                    <input placeholder="EXPIRY" maxLength={5} className="bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl outline-none font-black text-sm" />
                    <input placeholder="CVV" maxLength={3} className="bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl outline-none font-black text-sm" />
                  </div>
                </div>
              )}

              <button 
                onClick={confirmBooking}
                disabled={isProcessing}
                className="w-full py-5 bg-brand text-white rounded-[2rem] font-black text-lg hover-bg-brand shadow-2xl shadow-brand/20 transition-all"
              >
                {isProcessing ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto"></div> : `Pay $${totalAmount} & Finalize`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
