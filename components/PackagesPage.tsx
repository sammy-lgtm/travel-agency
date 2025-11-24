import React from 'react';

const PackagesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-20 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-primary-600 mb-8">Travel Packages</h1>
      <p className="text-slate-700 mb-6 max-w-2xl text-center">
        Explore our curated travel packages for every destination, budget, and interest. Find your perfect trip and start your adventure today!
      </p>
      {/* You can add more package cards or details here */}
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-primary-500 mb-4">Sample Package</h2>
        <ul className="list-disc pl-6 text-slate-600">
          <li>Destination: Kyoto, Japan</li>
          <li>Duration: 5 days</li>
          <li>Includes: Accommodation, guided tours, meals</li>
          <li>Price: $1,200 per person</li>
        </ul>
      </div>
    </div>
  );
};

export default PackagesPage;
