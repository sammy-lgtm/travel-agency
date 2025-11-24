import React from 'react';
import { Search, Calendar, MapPin, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop" 
          alt="Travel Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/40 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-semibold mb-6 border border-white/30">
            ✈️ Discover the Extraordinary
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Explore the World with <span className="text-accent-400">Confidence</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Curated travel packages, AI-powered itineraries, and unforgettable experiences await.
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl max-w-5xl mx-auto transform translate-y-0 md:translate-y-12 border border-white/50">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative group">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Destination</label>
              <div className="flex items-center gap-2 border-b-2 border-slate-200 pb-2 group-focus-within:border-primary-500 transition-colors">
                <MapPin size={20} className="text-primary-500" />
                <input type="text" placeholder="Where to?" className="w-full bg-transparent outline-none text-slate-900 placeholder-slate-400 font-medium" />
              </div>
            </div>
            
            <div className="relative group">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Date</label>
              <div className="flex items-center gap-2 border-b-2 border-slate-200 pb-2 group-focus-within:border-primary-500 transition-colors">
                <Calendar size={20} className="text-primary-500" />
                <input type="date" className="w-full bg-transparent outline-none text-slate-900 font-medium" />
              </div>
            </div>

            <div className="relative group">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Travelers</label>
              <div className="flex items-center gap-2 border-b-2 border-slate-200 pb-2 group-focus-within:border-primary-500 transition-colors">
                <Users size={20} className="text-primary-500" />
                <select className="w-full bg-transparent outline-none text-slate-900 font-medium appearance-none">
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>3-5 People</option>
                  <option>Group (5+)</option>
                </select>
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 transition-all active:scale-95">
                <Search size={20} />
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
