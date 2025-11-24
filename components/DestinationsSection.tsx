import React from 'react';
import { Link } from 'react-router-dom';

const destinations = [
  {
    name: 'Kyoto, Japan',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
    description: 'Experience ancient temples, cherry blossoms, and vibrant culture.'
  },
  {
    name: 'Swiss Alps',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1000&auto=format&fit=crop',
    description: 'Enjoy breathtaking mountain views and world-class skiing.'
  },
  {
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop',
    description: 'Relax on stunning beaches and explore lush jungles.'
  },
  {
    name: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?q=80&w=1000&auto=format&fit=crop',
    description: 'Discover iconic landmarks, art, and cuisine.'
  }
];

const DestinationsSection: React.FC = () => {
  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-primary-600 mb-12 text-center">Top Destinations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((dest) => (
            <div key={dest.name} className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden hover:scale-105 transition-transform">
              <img src={dest.image} alt={dest.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-primary-600 mb-2">{dest.name}</h3>
                <p className="text-slate-600 mb-4">{dest.description}</p>
                <a href="#packages" className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition-colors block text-center">View Packages</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
