
import React from 'react';
import { UserCheck, HeartHandshake, Stethoscope, Activity, ChevronRight, ArrowUpRight } from 'lucide-react';
import { ServiceCategory } from '../types';

interface ServicesSectionProps {
  onBookClick: (category: ServiceCategory) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onBookClick }) => {
  const categories = [
    { 
      id: ServiceCategory.PERSONAL_CARE, 
      label: "Personal Care", 
      icon: <UserCheck size={32} />, 
      color: "bg-blue-100 text-brand",
      img: "https://images.unsplash.com/photo-1576765608596-588927a053e1?auto=format&fit=crop&q=80&w=600",
      description: "Assistance with daily living activities, hygiene, and mobility support for those in need."
    },
    { 
      id: ServiceCategory.COMPANIONSHIP, 
      label: "Companionship", 
      icon: <HeartHandshake size={32} />, 
      color: "bg-pink-100 text-pink-600",
      img: "https://images.unsplash.com/photo-1516307364728-2276529362ee?auto=format&fit=crop&q=80&w=600",
      description: "Meaningful social interaction, accompaniment to events, and dedicated emotional support."
    },
    { 
      id: ServiceCategory.NURSING_SUPPORT, 
      label: "Nursing Support", 
      icon: <Stethoscope size={32} />, 
      color: "bg-green-100 text-green-600",
      img: "https://images.unsplash.com/photo-1584432743501-7d5c27a39169?auto=format&fit=crop&q=80&w=600",
      description: "Certified medical assistance, medication management, and clinical health monitoring."
    },
    { 
      id: ServiceCategory.RECOVERY_ASSIST, 
      label: "Recovery Assist", 
      icon: <Activity size={32} />, 
      color: "bg-amber-100 text-amber-600",
      img: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600",
      description: "Specialized support for post-operative recovery or physical rehabilitation."
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-4">PROFESSIONAL CARE SERVICES</h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">Tailored support for every life situation. Select a specialization that meets your unique care requirements.</p>
          </div>
          <button className="text-brand font-black text-sm flex items-center hover:underline group">
            Browse All Specialists <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <div 
              key={cat.id}
              onClick={() => onBookClick(cat.id)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6 shadow-xl transition-transform duration-500 group-hover:scale-[1.03]">
                <img src={cat.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={cat.label} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                   <div className={`${cat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                     {cat.icon}
                   </div>
                   <h3 className="text-2xl font-black text-white mb-2">{cat.label}</h3>
                   <p className="text-gray-300 text-xs font-medium line-clamp-2 mb-4">{cat.description}</p>
                   <div className="flex items-center text-white text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Book Now</span>
                      <ArrowUpRight size={14} className="ml-1" />
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
