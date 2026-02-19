
import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Star, ShieldCheck, Zap, Plus, Minus, X, Info } from 'lucide-react';
import { Caregiver } from '../types';

const MOCK_NEARBY_CAREGIVERS: Caregiver[] = [
  { id: 'm1', name: 'Dr. Anita K.', rating: 4.9, experienceYears: 15, specialties: ['Palliative Care', 'Nursing'], hourlyRate: 65, imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200', verified: true, lat: 0.0015, lng: 0.0025 },
  { id: 'm2', name: 'James T.', rating: 4.7, experienceYears: 5, specialties: ['Personal Care', 'Daily Tasks'], hourlyRate: 35, imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', verified: true, lat: -0.0025, lng: 0.0018 },
  { id: 'm3', name: 'Priya Verma', rating: 5.0, experienceYears: 8, specialties: ['Companionship', 'Health Coaching'], hourlyRate: 40, imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200', verified: true, lat: 0.0035, lng: -0.0015 },
];

interface MapExplorerProps {
  onBookCaregiver: (caregiver: Caregiver) => void;
}

export const MapExplorer: React.FC<MapExplorerProps> = ({ onBookCaregiver }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPin, setSelectedPin] = useState<Caregiver | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] bg-white dark:bg-gray-950">
        <div className="relative mb-8">
          <div className="w-24 h-24 border-8 border-brand/10 border-t-brand rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center"><MapPin className="text-brand animate-pulse" size={24}/></div>
        </div>
        <p className="font-black text-2xl tracking-tighter text-gray-900 dark:text-white uppercase">Locating Specialists</p>
        <p className="text-gray-500 font-bold mt-2">Connecting to nearby care professionals...</p>
      </div>
    );
  }

  return (
    <div className="relative h-[calc(100vh-80px)] w-full bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-100 transition-all duration-700" 
          style={{
            backgroundColor: 'currentColor',
            color: 'inherit',
            backgroundImage: `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
            backgroundSize: `${50 * zoom}px ${50 * zoom}px`,
            backgroundPosition: 'center'
          }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
             <path d="M0,40% L100%,40%" stroke="currentColor" strokeWidth="30" fill="none" />
             <path d="M40%,0 L40%,100%" stroke="currentColor" strokeWidth="40" fill="none" />
          </svg>
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            <div className="w-16 h-16 bg-brand rounded-full border-4 border-white shadow-2xl flex items-center justify-center text-white ring-8 ring-brand/10">
              <Navigation size={28} fill="currentColor" />
            </div>
            <div className="absolute -inset-10 bg-brand/5 rounded-full animate-ping"></div>
          </div>
        </div>

        {MOCK_NEARBY_CAREGIVERS.map((c) => (
          <button
            key={c.id} onClick={() => setSelectedPin(c)}
            style={{ top: `${50 + (c.lat || 0) * (5000 * zoom)}%`, left: `${50 + (c.lng || 0) * (5000 * zoom)}%` }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-20"
          >
            <div className="relative flex flex-col items-center">
              <div className={`bg-white dark:bg-gray-800 px-4 py-2 rounded-2xl shadow-2xl mb-3 border-2 transition-all ${selectedPin?.id === c.id ? 'border-brand scale-110' : 'border-transparent'}`}>
                <span className="text-sm font-black text-gray-900 dark:text-white">${c.hourlyRate}/h</span>
              </div>
              <div className={`w-16 h-16 rounded-3xl overflow-hidden border-4 transition-all ${selectedPin?.id === c.id ? 'border-brand' : 'border-white dark:border-gray-800'}`}>
                <img src={c.imageUrl} className="w-full h-full object-cover grayscale" alt={c.name} />
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedPin && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-lg px-4 z-40 animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-white dark:bg-gray-900 rounded-[3rem] shadow-2xl p-8 border border-white/10 relative">
            <button onClick={() => setSelectedPin(null)} className="absolute top-6 right-6 p-2 text-gray-400 hover:bg-gray-50 rounded-full"><X size={20}/></button>
            <div className="flex items-center space-x-6 mb-8">
              <img src={selectedPin.imageUrl} className="w-24 h-24 rounded-[2rem] object-cover grayscale shadow-xl" />
              <div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{selectedPin.name}</h3>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="bg-brand text-white px-2 py-0.5 rounded-lg text-xs font-black flex items-center space-x-1">
                    <span>{selectedPin.rating}</span>
                    <Star size={10} fill="currentColor" />
                  </div>
                  <span className="text-xs font-black uppercase text-gray-400 tracking-widest">{selectedPin.experienceYears} Years Exp</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => onBookCaregiver(selectedPin)}
              className="w-full bg-brand text-white py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-brand/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3"
            >
              <span>Instant Request</span>
              <Zap size={20} fill="currentColor" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
