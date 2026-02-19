
import React, { useState } from 'react';
import { User as UserIcon, Mail, Phone, MapPin, Calendar, LogOut, ShieldCheck, ChevronRight, Edit3, Plus, Trash2, CreditCard, ChevronLeft } from 'lucide-react';
import { User, Address, PaymentMethod } from '../types';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onUpdateUser: (user: User) => void;
}

type ProfileSection = 'overview' | 'edit' | 'addresses' | 'payments';

export const Profile: React.FC<ProfileProps> = ({ user, onLogout, onUpdateUser }) => {
  const [activeSection, setActiveSection] = useState<ProfileSection>('overview');
  const [editForm, setEditForm] = useState({ name: user.name, email: user.email, mobile: user.mobile });
  const [newAddress, setNewAddress] = useState({ label: 'Home' as Address['label'], fullAddress: '' });
  const [showAddAddress, setShowAddAddress] = useState(false);

  const handleEditProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ ...user, ...editForm });
    setActiveSection('overview');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    const address: Address = {
      id: Math.random().toString(36).substr(2, 9),
      ...newAddress
    };
    onUpdateUser({ ...user, savedAddresses: [...user.savedAddresses, address] });
    setShowAddAddress(false);
    setNewAddress({ label: 'Home', fullAddress: '' });
  };

  const removeAddress = (id: string) => {
    onUpdateUser({ ...user, savedAddresses: user.savedAddresses.filter(a => a.id !== id) });
  };

  const renderSectionHeader = (title: string) => (
    <div className="flex items-center space-x-4 mb-8">
      <button 
        onClick={() => setActiveSection('overview')}
        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
      >
        <ChevronLeft size={24} className="text-gray-400" />
      </button>
      <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase">{title}</h3>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Sidebar / Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-100/50 dark:shadow-black/20 flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="w-32 h-32 rounded-[2.5rem] bg-brand/10 border-4 border-white dark:border-gray-800 shadow-lg overflow-hidden flex items-center justify-center">
                {user.profileImage ? (
                  <img src={user.profileImage} className="w-full h-full object-cover" alt={user.name} />
                ) : (
                  <UserIcon size={48} className="text-brand" />
                )}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white dark:border-gray-800 flex items-center justify-center">
                <ShieldCheck size={14} className="text-white" />
              </div>
            </div>
            
            <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight mb-1">{user.name}</h2>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Gold Member</p>
            
            <div className="flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 text-brand px-4 py-2 rounded-full text-xs font-black uppercase tracking-tighter">
               <Calendar size={14} />
               <span>Joined {new Date(user.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
            </div>
            
            <div className="h-[1px] bg-gray-50 dark:bg-gray-800 w-full my-8"></div>
            
            <button 
              onClick={onLogout}
              className="w-full flex items-center justify-center space-x-2 text-red-500 font-black text-sm uppercase tracking-widest hover:text-red-700 transition-colors"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Dynamic Main Section */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm transition-all min-h-[500px]">
            
            {activeSection === 'overview' && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight uppercase">Account Overview</h3>
                
                <div className="grid gap-4">
                  {[
                    { id: 'edit', label: 'Edit Profile', icon: <Edit3 size={18} />, color: 'bg-blue-50 text-blue-600' },
                    { id: 'addresses', label: 'Saved Addresses', icon: <MapPin size={18} />, color: 'bg-green-50 text-green-600' },
                    { id: 'payments', label: 'Payment Methods', icon: <CreditCard size={18} />, color: 'bg-purple-50 text-purple-600' },
                  ].map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => setActiveSection(item.id as ProfileSection)}
                      className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-2xl transition-all group border border-transparent hover:border-gray-100 dark:hover:border-gray-700"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 ${item.color} dark:bg-opacity-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                          {item.icon}
                        </div>
                        <div className="text-left">
                          <p className="font-black text-gray-900 dark:text-white">{item.label}</p>
                          <p className="text-xs text-gray-400 font-medium">Manage your {item.label.toLowerCase()}</p>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-gray-300 group-hover:text-brand group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>

                <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                   <div className="flex items-center space-x-3 mb-2 text-brand">
                      <ShieldCheck size={20} />
                      <span className="font-black text-sm uppercase tracking-widest">Security Status</span>
                   </div>
                   <p className="text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                      Your account is protected with 256-bit encryption. We never share your personal data with third parties.
                   </p>
                </div>
              </div>
            )}

            {activeSection === 'edit' && (
              <div className="animate-in slide-in-from-right duration-300">
                {renderSectionHeader('Edit Personal Details')}
                <form onSubmit={handleEditProfile} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Full Name</label>
                    <input 
                      type="text" value={editForm.name}
                      onChange={e => setEditForm({...editForm, name: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-800 rounded-2xl py-4 px-6 text-sm font-bold dark:text-white border-none focus:ring-2 ring-brand/10 transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Email Address</label>
                    <input 
                      type="email" value={editForm.email}
                      onChange={e => setEditForm({...editForm, email: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-800 rounded-2xl py-4 px-6 text-sm font-bold dark:text-white border-none focus:ring-2 ring-brand/10 transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Mobile Number</label>
                    <input 
                      type="tel" value={editForm.mobile}
                      onChange={e => setEditForm({...editForm, mobile: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-800 rounded-2xl py-4 px-6 text-sm font-bold dark:text-white border-none focus:ring-2 ring-brand/10 transition-all outline-none"
                    />
                  </div>
                  <button type="submit" className="w-full bg-brand text-white py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-blue-100 dark:shadow-blue-900/40">
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {activeSection === 'addresses' && (
              <div className="animate-in slide-in-from-right duration-300">
                <div className="flex justify-between items-center mb-8">
                  {renderSectionHeader('Saved Addresses')}
                  {!showAddAddress && (
                    <button 
                      onClick={() => setShowAddAddress(true)}
                      className="flex items-center space-x-2 bg-brand/10 text-brand px-4 py-2 rounded-xl text-xs font-black uppercase tracking-tighter hover:bg-brand hover:text-white transition-all"
                    >
                      <Plus size={16} />
                      <span>Add New</span>
                    </button>
                  )}
                </div>

                {showAddAddress ? (
                  <form onSubmit={handleAddAddress} className="space-y-6 mb-8 bg-gray-50 dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 animate-in zoom-in duration-200">
                    <div className="flex space-x-2">
                      {['Home', 'Work', 'Other'].map(l => (
                        <button
                          key={l} type="button"
                          onClick={() => setNewAddress({...newAddress, label: l as any})}
                          className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-tighter transition-all ${newAddress.label === l ? 'bg-brand text-white' : 'bg-white dark:bg-gray-700 text-gray-400'}`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                    <textarea 
                      required placeholder="Full Address..." rows={3}
                      value={newAddress.fullAddress}
                      onChange={e => setNewAddress({...newAddress, fullAddress: e.target.value})}
                      className="w-full bg-white dark:bg-gray-700 rounded-2xl py-4 px-6 text-sm font-bold dark:text-white border-none focus:ring-2 ring-brand/10 transition-all outline-none resize-none"
                    ></textarea>
                    <div className="flex space-x-4">
                      <button type="submit" className="flex-1 bg-brand text-white py-4 rounded-2xl font-black">Add Address</button>
                      <button type="button" onClick={() => setShowAddAddress(false)} className="px-6 py-4 font-bold text-gray-400">Cancel</button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    {user.savedAddresses.length === 0 ? (
                      <p className="text-center py-12 text-gray-400 font-bold">No saved addresses yet.</p>
                    ) : (
                      user.savedAddresses.map(addr => (
                        <div key={addr.id} className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-800 rounded-[2rem] border border-gray-100 dark:border-gray-700">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-white dark:bg-gray-700 rounded-xl flex items-center justify-center text-brand shadow-sm">
                              <MapPin size={20} />
                            </div>
                            <div>
                              <p className="font-black text-gray-900 dark:text-white leading-none mb-1">{addr.label}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{addr.fullAddress}</p>
                            </div>
                          </div>
                          <button onClick={() => removeAddress(addr.id)} className="p-2 text-gray-300 hover:text-red-500 transition-colors">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}

            {activeSection === 'payments' && (
              <div className="animate-in slide-in-from-right duration-300">
                {renderSectionHeader('Payment Methods')}
                
                <div className="space-y-6">
                  {/* Visual Credit Card */}
                  <div className="aspect-[1.6/1] w-full max-w-sm mx-auto bg-gradient-to-br from-gray-900 to-gray-800 dark:from-brand dark:to-blue-800 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="flex justify-between items-start mb-12">
                      <CreditCard size={32} />
                      <span className="font-black italic text-2xl tracking-tighter">KARIMA</span>
                    </div>
                    <div className="space-y-6">
                      <p className="text-2xl font-black tracking-[0.2em]">•••• •••• •••• 4242</p>
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Card Holder</p>
                          <p className="font-bold tracking-tight uppercase">{user.name}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Expires</p>
                          <p className="font-bold tracking-tight">12/26</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8">
                     <p className="text-xs font-black text-gray-400 uppercase tracking-widest px-2 mb-4">Saved Cards</p>
                     <div className="p-5 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 group hover:border-brand/40 transition-all cursor-pointer">
                        <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-400 group-hover:text-brand transition-colors">
                          <Plus size={20} />
                        </div>
                        <span className="text-sm font-bold text-gray-400 group-hover:text-gray-600 transition-colors">Add New Card</span>
                     </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};
