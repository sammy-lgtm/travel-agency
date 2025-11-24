import React, { useState } from 'react';
import { PackageCard } from './PackageCard';
import { TravelPackage } from '../types';
import { X, CheckCircle, Calendar, Users, Info } from 'lucide-react';

const POPULAR_PACKAGES: TravelPackage[] = [
  {
    id: '1',
    title: 'Bali Bliss Retreat',
    destination: 'Bali, Indonesia',
    duration: 7,
    price: 1299,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop',
    rating: 4.8,
    reviews: 124,
    features: ['5-Star Beach Resort', 'Daily Breakfast & Dinner', 'Private Temple Tour', 'Spa Treatment'],
    description: 'Experience the magic of the Island of Gods. Relax in luxury villas, explore ancient temples, and rejuvenate with traditional Balinese spa treatments.',
    hotel: 'The Mulia Nusa Dua'
  },
  {
    id: '2',
    title: 'Swiss Alps Adventure',
    destination: 'Interlaken, Switzerland',
    duration: 5,
    price: 2499,
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2000&auto=format&fit=crop',
    rating: 4.9,
    reviews: 89,
    features: ['Scenic Train Rides', 'Mountain Hiking Guide', 'Fondue Dinner', 'Hotel with Mountain View'],
    description: 'Breathtaking views, fresh mountain air, and cozy chalets. Perfect for nature lovers and adventure seekers.',
    hotel: 'Victoria-Jungfrau Grand Hotel'
  },
  {
    id: '3',
    title: 'Santorini Sunset Dreams',
    destination: 'Santorini, Greece',
    duration: 6,
    price: 1899,
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=2000&auto=format&fit=crop',
    rating: 4.7,
    reviews: 215,
    features: ['Caldera View Suite', 'Catamaran Sunset Cruise', 'Wine Tasting Tour', 'Airport Transfers'],
    description: 'Witness the world\'s most famous sunset. Explore white-washed villages, volcanic beaches, and exquisite Greek cuisine.',
    hotel: 'Canaves Oia Suites'
  },
   {
    id: '4',
    title: 'Kyoto Cultural Immersion',
    destination: 'Kyoto, Japan',
    duration: 8,
    price: 2150,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000&auto=format&fit=crop',
    rating: 4.9,
    reviews: 340,
    features: ['Traditional Ryokan Stay', 'Tea Ceremony', 'Bamboo Forest Tour', 'Bullet Train Pass'],
    description: 'Step back in time in the ancient capital. Walk through thousands of torii gates and experience authentic Japanese hospitality.',
    hotel: 'Ryokan Inn Yoshida-sanso'
  }
];

export const PackagesSection: React.FC = () => {
  const [selectedPkg, setSelectedPkg] = useState<TravelPackage | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const handleBook = (pkg: TravelPackage) => {
    setSelectedPkg(pkg);
    setShowBookingForm(true);
  };

  const closeModal = () => {
    setShowBookingForm(false);
    setSelectedPkg(null);
  };

  return (
    <section id="packages" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Popular Packages</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Handpicked experiences designed to give you the best of every destination. All-inclusive luxury at unbeatable prices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {POPULAR_PACKAGES.map(pkg => (
            <PackageCard key={pkg.id} pkg={pkg} onBook={handleBook} />
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingForm && selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row relative">
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-white/50 hover:bg-white rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            {/* Left Side - Image & Summary */}
            <div className="md:w-2/5 relative">
              <img 
                src={selectedPkg.image} 
                alt={selectedPkg.title} 
                className="w-full h-48 md:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent p-8 flex flex-col justify-end text-white">
                <h3 className="text-2xl font-bold mb-2">{selectedPkg.title}</h3>
                <p className="text-sm opacity-90 mb-4">{selectedPkg.destination}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedPkg.features.map((feat, i) => (
                    <span key={i} className="text-xs bg-white/20 backdrop-blur-md px-2 py-1 rounded border border-white/10">
                      {feat}
                    </span>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-xs opacity-70">Total Price</p>
                  <p className="text-3xl font-bold">${selectedPkg.price} <span className="text-sm font-normal opacity-70">/ person</span></p>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="md:w-3/5 p-8 bg-white">
              <h4 className="text-xl font-bold text-slate-900 mb-6">Confirm Booking</h4>
              <form onSubmit={(e) => { e.preventDefault(); alert("Booking Simulated!"); closeModal(); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">First Name</label>
                    <input type="text" className="w-full p-2.5 rounded-lg border border-slate-300 focus:border-primary-500 outline-none" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Last Name</label>
                    <input type="text" className="w-full p-2.5 rounded-lg border border-slate-300 focus:border-primary-500 outline-none" placeholder="Doe" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                  <input type="email" className="w-full p-2.5 rounded-lg border border-slate-300 focus:border-primary-500 outline-none" placeholder="john@example.com" />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                   <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Date</label>
                     <div className="relative">
                       <Calendar className="absolute left-3 top-2.5 text-slate-400" size={18} />
                       <input type="date" className="w-full pl-10 p-2.5 rounded-lg border border-slate-300 focus:border-primary-500 outline-none" />
                     </div>
                   </div>
                   <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Travelers</label>
                     <div className="relative">
                       <Users className="absolute left-3 top-2.5 text-slate-400" size={18} />
                       <input type="number" min="1" defaultValue="1" className="w-full pl-10 p-2.5 rounded-lg border border-slate-300 focus:border-primary-500 outline-none" />
                     </div>
                   </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl flex gap-3 mb-6">
                  <Info className="text-blue-500 shrink-0 mt-0.5" size={20} />
                  <p className="text-xs text-blue-700 leading-relaxed">
                    By clicking "Complete Booking", you reserve your spot. No payment is required today. Our agent will contact you within 24 hours to finalize details.
                  </p>
                </div>

                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2">
                  <CheckCircle size={20} />
                  Complete Booking
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
