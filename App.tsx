
import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Clock, 
  User, 
  HelpCircle, 
  MapPin, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  ShieldCheck, 
  CreditCard, 
  Phone, 
  Bell, 
  LogOut, 
  Plus, 
  CheckCircle2, 
  AlertCircle, 
  Wallet,
  Check,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { AppView, TabType, BookingStep, Caregiver, Session, Address, ProfileSubView } from './types';

const MOCK_CAREGIVER: Caregiver = {
  id: 'cg_1',
  name: 'Anita Sharma',
  imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
  rating: 4.9,
  eta: '8 mins away',
  verified: true,
  hourlyRate: 450,
  previousWork: [
    { client: 'Mrs. Kapoor', description: 'Post-operative recovery support for 3 months.', rating: 5 },
    { client: 'Mr. Reddy', description: 'Daily companion care and medication management.', rating: 4.8 }
  ],
  trustSignals: { id: true, background: true, orientation: true }
};

const MOCK_ADDRESSES: Address[] = [
  { id: 'a1', label: 'Home', address: 'Silver Oaks, Indiranagar, Bangalore' },
  { id: 'a2', label: 'Work', address: 'Tech Park, Whitefield, Bangalore' },
];

const AVAILABLE_TIMES = [
  '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM',
  '07:00 PM', '08:00 PM', '09:00 PM'
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('splash');
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [bookingStep, setBookingStep] = useState<BookingStep>('map');
  const [profileSubView, setProfileSubView] = useState<ProfileSubView>('root');
  const [durationHours, setDurationHours] = useState(1);
  const [selectedTime, setSelectedTime] = useState('09:00 AM');
  const [countdown, setCountdown] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('UPI');
  const [walletBalance, setWalletBalance] = useState(2500); 
  const [isExtension, setIsExtension] = useState(false); 
  const [userRating, setUserRating] = useState(0);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [sessions, setSessions] = useState<Session[]>([
    { id: 's1', date: 'Oct 24, 2024', duration: '3h', caregiver: 'Anita Sharma', amount: '₹1350', status: 'completed' },
    { id: 's2', date: 'Oct 20, 2024', duration: '1h', caregiver: 'David Miller', amount: '₹450', status: 'completed' },
  ]);

  useEffect(() => {
    if (currentView === 'splash') {
      const timer = setTimeout(() => setCurrentView('main'), 2000);
      return () => clearTimeout(timer);
    }
  }, [currentView]);

  useEffect(() => {
    let timer: any;
    if (bookingStep === 'searching') {
      timer = setTimeout(() => setBookingStep('found'), 2500);
    } else if (bookingStep === 'live') {
      timer = setTimeout(() => {
        setCountdown(durationHours * 3600);
        setBookingStep('ongoing');
      }, 3000);
    }
    return () => { if (timer) clearTimeout(timer); };
  }, [bookingStep, durationHours]);

  useEffect(() => {
    let interval: any;
    if (bookingStep === 'ongoing' && countdown > 0) {
      interval = setInterval(() => setCountdown(prev => prev - 1), 1000);
    } else if (bookingStep === 'ongoing' && countdown === 0) {
      setBookingStep('complete');
    }
    return () => clearInterval(interval);
  }, [bookingStep, countdown]);

  const formatTimer = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handlePayment = () => {
    const cost = isExtension ? 450 : (durationHours * 450);
    
    if (selectedPayment === 'Karima Wallet') {
      if (walletBalance < cost) {
        alert("Insufficient wallet balance. Please add funds or choose another method.");
        return;
      }
      setWalletBalance(prev => prev - cost);
    }

    if (isExtension) {
      setCountdown(prev => prev + 3600);
      setDurationHours(prev => prev + 1);
      setIsExtension(false);
      setBookingStep('ongoing');
    } else {
      setBookingStep('live');
    }
  };

  const handleAddFunds = () => {
    setWalletBalance(prev => prev + 500);
  };

  const renderSplash = () => (
    <div className="fixed inset-0 bg-brand flex flex-col items-center justify-center z-[100] animate-in fade-in duration-500">
      <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center text-brand text-5xl font-black italic shadow-2xl animate-bounce">
        K
      </div>
      <h1 className="text-white text-4xl font-black mt-8 tracking-tighter italic">KARIMA</h1>
      <div className="mt-4 flex space-x-1">
        <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-pulse"></div>
        <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-pulse delay-75"></div>
        <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-pulse delay-150"></div>
      </div>
    </div>
  );

  const renderHomeFlow = () => {
    switch(bookingStep) {
      case 'map':
        return (
          <div className="flex-grow relative bg-gray-50 h-full overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-16 bg-brand flex items-center justify-between px-6 z-10 shadow-lg">
              <MapPin size={20} className="text-white" />
              <span className="text-white font-black text-xl italic tracking-tighter">Karima</span>
              <User size={20} className="text-white" onClick={() => setActiveTab('profile')} />
            </div>
            <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/77.5946,12.9716,13/600x1200?access_token=none')] bg-cover opacity-60 flex items-center justify-center">
              <div className="w-5 h-5 bg-brand rounded-full ring-8 ring-brand/20 animate-pulse absolute top-1/3 left-1/4"></div>
              <div className="w-5 h-5 bg-brand rounded-full ring-8 ring-brand/20 animate-pulse absolute bottom-1/3 right-1/4"></div>
            </div>
            <div className="absolute bottom-6 inset-x-6 bg-white p-8 rounded-[2.5rem] shadow-2xl space-y-6 border border-gray-100">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">Select Duration</span>
                  <span className="text-brand font-black text-xl">{durationHours} Hours</span>
                </div>
                <input 
                  type="range" min="1" max="24" value={durationHours} 
                  onChange={(e) => setDurationHours(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand"
                />
              </div>
              <button onClick={() => isAuthenticated ? setBookingStep('time') : setBookingStep('login')} className="btn-primary">Request Care</button>
            </div>
          </div>
        );
      case 'login':
        return (
          <div className="flex-grow flex flex-col items-center justify-between p-10 bg-white h-full animate-in slide-in-from-bottom duration-500">
            <div className="w-12 h-12 bg-brand rounded-xl flex items-center justify-center text-white text-xl font-black italic">K</div>
            <div className="w-full space-y-6">
              <h2 className="text-2xl font-black text-center tracking-tight text-gray-900">Sign in to Continue</h2>
              <input type="tel" placeholder="Mobile Number" className="input-field" />
              <button onClick={() => { setIsAuthenticated(true); setBookingStep('time'); }} className="btn-primary">Verify Number</button>
            </div>
            <button onClick={() => setBookingStep('map')} className="text-gray-400 font-bold text-sm">Cancel</button>
          </div>
        );
      case 'time':
        return (
          <div className="flex-grow flex flex-col items-center justify-center p-8 bg-white h-full animate-in slide-in-from-bottom duration-300">
            <div className="mb-12 text-center">
              <h2 className="font-black text-2xl tracking-tight text-gray-900 uppercase">Set Start Time</h2>
              <p className="text-gray-400 text-xs font-bold mt-1 tracking-widest">Select when you want care to arrive</p>
            </div>
            
            <div className="w-full max-w-xs h-[300px] overflow-y-auto no-scrollbar mask-fade flex flex-col items-center space-y-6 py-20">
              {AVAILABLE_TIMES.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`text-center transition-all duration-300 transform ${
                    selectedTime === time 
                    ? 'text-5xl font-black text-brand scale-110 opacity-100' 
                    : 'text-3xl font-black text-gray-200 scale-90 opacity-40 hover:opacity-60'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="w-full mt-12 space-y-4">
              <button onClick={() => setBookingStep('confirm')} className="btn-primary">Confirm Selection</button>
              <button onClick={() => setBookingStep('map')} className="w-full text-gray-400 font-bold text-sm uppercase tracking-widest text-center">Back</button>
            </div>
          </div>
        );
      case 'confirm':
        return (
          <div className="flex-grow flex flex-col justify-center p-10 bg-white h-full animate-in fade-in duration-300">
            <div className="border border-gray-100 p-8 rounded-[2.5rem] space-y-8 text-center shadow-xl">
               <div className="space-y-1">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Planned Arrival</p>
                 <p className="text-xl font-black text-gray-900">Today, {selectedTime}</p>
               </div>
               <div className="space-y-1">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Service Cost</p>
                 <p className="text-4xl font-black text-brand">₹{durationHours * 450}</p>
               </div>
               <div className="space-y-1">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Duration</p>
                 <p className="text-xl font-black text-gray-900">{durationHours} Hour{durationHours > 1 ? 's' : ''}</p>
               </div>
               <div className="space-y-4 pt-4">
                 <button onClick={() => setBookingStep('searching')} className="btn-primary">Confirm Booking</button>
                 <button onClick={() => setBookingStep('time')} className="w-full text-gray-400 font-bold text-sm text-center">Modify Time</button>
               </div>
            </div>
          </div>
        );
      case 'searching':
        return (
          <div className="flex-grow flex flex-col items-center justify-center bg-white space-y-8 h-full">
            <div className="loader"></div>
            <p className="font-black text-xl tracking-tighter text-gray-900 uppercase">Finding Specialist</p>
          </div>
        );
      case 'found':
        return (
          <div className="flex-grow flex flex-col bg-white h-full animate-in slide-in-from-bottom duration-500">
            <div className="h-1/3 bg-gray-50 relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/77.5946,12.9716,14/400x300?access_token=none')] bg-cover opacity-30"></div>
            </div>
            <div className="flex-grow -mt-10 bg-white rounded-t-[3rem] p-10 flex flex-col items-center text-center shadow-2xl relative z-20">
              <img src={MOCK_CAREGIVER.imageUrl} className="w-24 h-24 rounded-[2rem] object-cover border-4 border-white shadow-xl mb-6" alt="C" />
              <h3 className="text-2xl font-black text-gray-900 mb-1">{MOCK_CAREGIVER.name}</h3>
              <p className="text-brand font-black text-sm uppercase tracking-widest mb-1">{MOCK_CAREGIVER.eta}</p>
              <div className="flex items-center space-x-1 text-amber-400 mb-8"><Star size={16} fill="currentColor" /><span className="text-gray-900 font-black">{MOCK_CAREGIVER.rating}</span></div>
              <div className="w-full space-y-4">
                <button onClick={() => setBookingStep('pay')} className="btn-primary">Continue to Payment</button>
                <button onClick={() => setBookingStep('caregiver_profile')} className="w-full text-gray-400 font-bold text-sm uppercase tracking-widest">View Profile</button>
              </div>
            </div>
          </div>
        );
      case 'caregiver_profile':
        return (
          <div className="flex-grow bg-white h-full overflow-y-auto no-scrollbar animate-in slide-in-from-right duration-300">
            <div className="p-8 space-y-8">
              <button onClick={() => setBookingStep('found')} className="p-2 -ml-2 hover:bg-gray-50 rounded-full transition-colors"><ChevronLeft size={24} className="text-gray-400"/></button>
              <div className="flex items-center space-x-6">
                 <img src={MOCK_CAREGIVER.imageUrl} className="w-20 h-20 rounded-[1.5rem] object-cover" />
                 <div><h2 className="text-2xl font-black text-gray-900 leading-none">{MOCK_CAREGIVER.name}</h2><p className="text-brand font-bold text-xs uppercase tracking-widest mt-1">Verified Expert</p></div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-2xl text-center"><p className="text-xs font-black text-gray-900">{MOCK_CAREGIVER.rating}</p><p className="text-[8px] font-bold text-gray-400 uppercase">Rating</p></div>
                <div className="p-4 bg-gray-50 rounded-2xl text-center"><p className="text-xs font-black text-gray-900">102</p><p className="text-[8px] font-bold text-gray-400 uppercase">Sessions</p></div>
                <div className="p-4 bg-gray-50 rounded-2xl text-center"><p className="text-xs font-black text-gray-900">₹450/hr</p><p className="text-[8px] font-bold text-gray-400 uppercase">Rate</p></div>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Previous Work</h4>
                {MOCK_CAREGIVER.previousWork?.map((job, i) => (
                  <div key={i} className="p-5 border border-gray-100 rounded-2xl space-y-2">
                    <div className="flex justify-between items-center"><p className="font-black text-gray-900 text-sm">{job.client}</p><div className="flex text-amber-400"><Star size={10} fill="currentColor" /> <span className="text-[10px] ml-1 font-bold text-gray-900">{job.rating}</span></div></div>
                    <p className="text-xs text-gray-500 leading-relaxed font-medium">{job.description}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => setBookingStep('pay')} className="btn-primary mt-8">Book Anita</button>
            </div>
          </div>
        );
      case 'pay':
        const chargeAmount = isExtension ? 450 : (durationHours * 450);
        return (
          <div className="flex-grow p-10 bg-white space-y-10 h-full animate-in fade-in duration-300">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase">{isExtension ? 'Extension Payment' : 'Payment'}</h2>
            <div className="bg-brand/5 p-6 rounded-[2rem] border border-brand/10 flex justify-between items-center">
              <div><p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Amount Due</p><p className="text-3xl font-black text-brand">₹{chargeAmount}</p></div>
              <div className="text-right"><p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Wallet Balance</p><p className="text-lg font-black text-gray-700">₹{walletBalance}</p></div>
            </div>
            <div className="space-y-4">
               {['UPI', 'Credit Card', 'Karima Wallet'].map(p => (
                 <button 
                  key={p} onClick={() => setSelectedPayment(p)}
                  className={`w-full p-6 rounded-[2rem] border-2 transition-all flex items-center justify-between ${selectedPayment === p ? 'border-brand bg-brand/5' : 'border-gray-50 bg-gray-50/30'}`}
                >
                    <span className={`font-bold ${selectedPayment === p ? 'text-brand' : 'text-gray-700'}`}>{p}</span>
                    <div className={`w-5 h-5 rounded-full border-2 transition-all ${selectedPayment === p ? 'border-brand bg-brand flex items-center justify-center' : 'border-gray-200'}`}>{selectedPayment === p && <Check size={12} className="text-white"/>}</div>
                 </button>
               ))}
            </div>
            <button onClick={handlePayment} className="btn-primary mt-12">Pay Now</button>
            <button onClick={() => { setIsExtension(false); setBookingStep('found'); }} className="w-full text-gray-400 font-bold text-sm uppercase tracking-widest">Back</button>
          </div>
        );
      case 'live':
        return (
          <div className="flex-grow relative bg-gray-50 h-full flex flex-col items-center justify-center">
             <div className="loader mb-6"></div>
             <p className="font-black text-gray-900 uppercase tracking-[0.2em]">Anita is on the way...</p>
          </div>
        );
      case 'ongoing':
        return (
          <div className="flex-grow flex flex-col items-center justify-center bg-white p-10 space-y-12 h-full animate-in fade-in duration-500">
            <div className="text-center space-y-4">
              <div className="text-7xl font-black text-gray-900 tracking-tighter tabular-nums">{formatTimer(countdown)}</div>
              <p className="font-black text-brand text-[10px] uppercase tracking-[0.4em]">Care in Progress</p>
            </div>
            <div className="w-full space-y-4">
               <button onClick={() => { setIsExtension(true); setBookingStep('pay'); }} className="btn-primary">Extend by 1 Hour (₹450)</button>
               <button onClick={() => setBookingStep('complete')} className="w-full py-4 bg-gray-100 text-gray-900 rounded-[1.25rem] font-black text-sm hover:bg-gray-200 transition-all text-center">End Session</button>
               <button className="w-full text-red-500 bg-red-50 py-3 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest">Emergency</button>
            </div>
          </div>
        );
      case 'complete':
        return (
          <div className="flex-grow flex flex-col items-center justify-center p-10 bg-white space-y-10 text-center h-full animate-in zoom-in duration-500">
             <div className="w-20 h-20 bg-green-50 text-green-500 rounded-3xl flex items-center justify-center"><CheckCircle2 size={40} /></div>
             <div className="space-y-2">
                <h2 className="text-3xl font-black text-gray-900 tracking-tighter">Session Complete</h2>
                <div className="flex flex-col items-center space-y-1 my-4"><span className="text-xs font-black text-gray-400 uppercase tracking-widest">Final Total</span><span className="text-2xl font-black text-brand">₹{durationHours * 450}</span></div>
                <p className="text-gray-400 font-medium text-sm">{ratingSubmitted ? 'Rating received!' : 'Rate Anita for this session'}</p>
             </div>
             {!ratingSubmitted ? (
               <div className="flex space-x-2">
                  {[1,2,3,4,5].map(s => (
                    <button key={s} onClick={() => setUserRating(s)}>
                      <Star size={32} className={userRating >= s ? 'text-amber-400' : 'text-gray-200'} fill={userRating >= s ? "currentColor" : "none"} />
                    </button>
                  ))}
               </div>
             ) : (
               <div className="bg-blue-50 text-brand px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest">Thanks for rating!</div>
             )}
             <div className="w-full space-y-4 pt-10">
                <button onClick={() => { setRatingSubmitted(true); setTimeout(() => { setBookingStep('map'); setRatingSubmitted(false); setUserRating(0); }, 1500); }} className="btn-primary" disabled={userRating === 0 || ratingSubmitted}>Submit Rating</button>
                <button onClick={() => setBookingStep('map')} className="w-full text-gray-400 font-black text-xs uppercase tracking-widest">Back to Map</button>
             </div>
          </div>
        );
      default: return null;
    }
  };

  const renderProfile = () => {
    switch(profileSubView) {
      case 'root':
        return (
          <div className="flex-grow bg-white p-8 space-y-10 overflow-y-auto no-scrollbar h-full">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-24 h-24 bg-gray-50 rounded-[2.5rem] flex items-center justify-center text-gray-200 border border-gray-100 shadow-sm"><User size={48} /></div>
              <div className="text-center"><h3 className="text-2xl font-black text-gray-900 tracking-tight">Abhishek K.</h3><p className="text-[10px] font-black text-brand uppercase tracking-widest mt-1">Premium Member</p></div>
            </div>
            <div className="bg-brand rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10 space-y-6">
                <div className="flex items-center space-x-2"><Wallet size={16} /><span className="text-[10px] font-black uppercase tracking-widest opacity-80">Karima Wallet</span></div>
                <h2 className="text-4xl font-black">₹{walletBalance}</h2>
                <button onClick={handleAddFunds} className="w-full py-4 bg-white text-brand rounded-[1.25rem] font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-xl"><Plus size={16} /><span>Add Funds</span></button>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            </div>
            <div className="space-y-1">
               {[{ id: 'addresses', label: 'Saved Addresses', icon: <MapPin size={18} /> }, { id: 'payments', label: 'Payment Methods', icon: <CreditCard size={18} /> }].map(item => (
                 <button key={item.id} onClick={() => setProfileSubView(item.id as any)} className="w-full flex items-center justify-between py-5 border-b border-gray-50 last:border-0 group">
                   <div className="flex items-center space-x-4"><span className="text-gray-300 group-hover:text-brand transition-colors">{item.icon}</span><span className="text-sm font-bold text-gray-700">{item.label}</span></div>
                   <ChevronRight size={16} className="text-gray-200" />
                 </button>
               ))}
               <button onClick={() => { setIsAuthenticated(false); setBookingStep('map'); setActiveTab('home'); }} className="w-full flex items-center justify-center space-x-2 pt-10 text-red-500 font-black text-xs uppercase tracking-widest"><LogOut size={16} /><span>Logout</span></button>
            </div>
          </div>
        );
      case 'addresses':
        return (
          <div className="flex-grow bg-white p-8 space-y-8 animate-in slide-in-from-right duration-300 h-full">
            <div className="flex items-center space-x-4" onClick={() => setProfileSubView('root')}><ChevronLeft size={24} className="text-gray-400" /><h3 className="font-black text-xl uppercase tracking-tight">Addresses</h3></div>
            <div className="space-y-4">
               {MOCK_ADDRESSES.map(a => (<div key={a.id} className="p-6 rounded-[2rem] bg-gray-50/50 border border-gray-100 flex items-center justify-between"><div><p className="font-black text-gray-900 mb-1">{a.label}</p><p className="text-[10px] font-medium text-gray-400 leading-tight uppercase tracking-widest">{a.address}</p></div><CheckCircle2 size={18} className="text-brand" /></div>))}
               <button className="w-full py-5 border-2 border-dashed border-gray-100 rounded-[2rem] text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center space-x-2"><Plus size={16} /><span>Add New Address</span></button>
            </div>
          </div>
        );
      default: return null;
    }
  };

  const renderSessions = () => (
    <div className="flex-grow bg-white p-8 space-y-8 overflow-y-auto no-scrollbar h-full">
       <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase mb-10">History</h2>
       <div className="space-y-4">
          {sessions.map(s => (
            <div key={s.id} className="p-6 rounded-[2rem] bg-gray-50/50 border border-gray-100 flex items-center justify-between">
              <div><p className="font-black text-gray-900 mb-1">{s.caregiver}</p><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{s.date} • {s.duration}</p></div>
              <p className="font-black text-brand text-lg">{s.amount}</p>
            </div>
          ))}
       </div>
    </div>
  );

  return (
    <div className="h-full w-full bg-white select-none">
      {currentView === 'splash' && renderSplash()}
      {currentView === 'main' && (
        <div className="flex-grow flex flex-col h-full w-full">
          <div className="flex-grow flex flex-col overflow-hidden w-full">
            {activeTab === 'home' && renderHomeFlow()}
            {activeTab === 'sessions' && renderSessions()}
            {activeTab === 'profile' && renderProfile()}
            {activeTab === 'support' && (
              <div className="flex-grow bg-white p-8 space-y-8 h-full"><h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase mb-10">Support</h2><button className="w-full py-5 bg-red-50 text-red-500 rounded-[2rem] font-black text-[10px] uppercase tracking-widest flex items-center justify-center space-x-2"><AlertCircle size={18} /><span>Emergency Contact</span></button></div>
            )}
          </div>
          {(['map', 'time', 'confirm', 'complete'].includes(bookingStep) || activeTab !== 'home') && bookingStep !== 'login' && bookingStep !== 'caregiver_profile' && (
            <div className="h-20 bg-white border-t border-gray-50 flex items-center justify-around safe-area-bottom shrink-0 w-full z-50">
              <button onClick={() => { setActiveTab('home'); setBookingStep('map'); }} className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}><Home size={22} /></button>
              <button onClick={() => setActiveTab('sessions')} className={`nav-item ${activeTab === 'sessions' ? 'active' : ''}`}><Clock size={22} /></button>
              <button onClick={() => { setActiveTab('profile'); setProfileSubView('root'); }} className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}><User size={22} /></button>
              <button onClick={() => setActiveTab('support')} className={`nav-item ${activeTab === 'support' ? 'active' : ''}`}><HelpCircle size={22} /></button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
