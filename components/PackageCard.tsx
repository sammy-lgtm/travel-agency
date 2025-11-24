import React from 'react';
import { Star, Clock, MapPin, Check } from 'lucide-react';
import { TravelPackage } from '../types';

interface PackageCardProps {
  pkg: TravelPackage;
  onBook: (pkg: TravelPackage) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg, onBook }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group border border-slate-100">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
          <Star size={12} className="text-accent-500 fill-accent-500" />
          {pkg.rating} ({pkg.reviews})
        </div>
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
           <span className="text-white text-sm font-medium flex items-center gap-1">
             <MapPin size={14} /> {pkg.destination}
           </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{pkg.title}</h3>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
          <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
            <Clock size={14} className="text-primary-500" /> {pkg.duration} Days
          </span>
          <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
            Hotel: {pkg.hotel}
          </span>
        </div>

        <div className="space-y-2 mb-6">
            {pkg.features.slice(0, 3).map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                    <span className="line-clamp-1">{feat}</span>
                </div>
            ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-400">Starting from</p>
            <p className="text-2xl font-bold text-primary-600">${pkg.price}</p>
          </div>
          <button 
            onClick={() => onBook(pkg)}
            className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-semibold transition-colors text-sm"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
};
