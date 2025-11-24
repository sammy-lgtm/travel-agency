import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, Map, Calendar, DollarSign, List, Download } from 'lucide-react';
import { generateItinerary } from '../services/geminiService';
import { AIItineraryResponse, BookingFormData } from '../types';

export const AIPlanner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIItineraryResponse | null>(null);
  const [formData, setFormData] = useState<BookingFormData>({
    destination: 'Kyoto, Japan',
    checkIn: '',
    guests: 2,
    duration: 3,
    budget: 'Moderate',
    interests: 'Culture, Food, History'
  });
  // Auto-generate itinerary on mount
  useEffect(() => {
    const autoGenerate = async () => {
      setLoading(true);
      setResult(null);
      try {
        const data = await generateItinerary(formData);
        setResult(data);
      } catch (error) {
        console.error("Failed to generate itinerary", error);
      } finally {
        setLoading(false);
      }
    };
    autoGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.destination) return;
    
    setLoading(true);
    setResult(null);
    try {
      const data = await generateItinerary(formData);
      setResult(data);
    } catch (error) {
      console.error("Failed to generate itinerary", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="planner" className="py-20 bg-slate-50 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/3"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-primary-600 font-bold tracking-wider uppercase text-sm">Smart Travel</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2">AI Itinerary Planner <Sparkles className="inline text-accent-500 mb-2" /></h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Not sure where to start? Let our AI architect your perfect trip based on your interests, budget, and schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Side */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 sticky top-24">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Map size={24} className="text-primary-500" /> Trip Details
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Destination</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Kyoto, Japan" 
                    className="w-full p-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    value={formData.destination}
                    onChange={e => setFormData({...formData, destination: e.target.value})}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Duration (Days)</label>
                    <input 
                        type="number" 
                        min="1" 
                        max="14"
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                        value={formData.duration}
                        onChange={e => setFormData({...formData, duration: parseInt(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Travelers</label>
                    <input 
                        type="number" 
                        min="1" 
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                        value={formData.guests}
                        onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                    />
                  </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Budget</label>
                    <select 
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white"
                        value={formData.budget}
                        onChange={e => setFormData({...formData, budget: e.target.value})}
                    >
                        <option>Budget-friendly</option>
                        <option>Moderate</option>
                        <option>Luxury</option>
                    </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Interests</label>
                  <textarea 
                    placeholder="e.g. History, Food, Hiking, Anime..." 
                    className="w-full p-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all h-24 resize-none"
                    value={formData.interests}
                    onChange={e => setFormData({...formData, interests: e.target.value})}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
                  {loading ? 'Generating Plan...' : 'Generate Itinerary'}
                </button>
              </form>
            </div>
          </div>

          {/* Result Side */}
          <div className="lg:col-span-8">
            {!result && !loading && (
                <div className="h-full flex flex-col items-center justify-center bg-white rounded-2xl border-2 border-dashed border-slate-200 p-12 text-slate-400">
                    <Map size={64} className="mb-4 opacity-20" />
                    <p className="text-xl font-medium">Your dream itinerary will appear here.</p>
                    <p className="text-sm">Fill out the form to get started.</p>
                </div>
            )}
            
            {loading && (
                 <div className="h-full flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-100 p-12 min-h-[400px]">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Sparkles size={20} className="text-accent-500 animate-pulse" />
                        </div>
                    </div>
                    <p className="text-slate-600 mt-6 font-medium animate-pulse">Consulting travel experts...</p>
                 </div>
            )}

            {result && (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-fade-in-up">
                <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-accent-500 rounded-full blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
                    <h3 className="text-3xl font-bold relative z-10 mb-2">Trip to {result.destination}</h3>
                    <p className="text-slate-300 relative z-10 max-w-2xl">{result.summary}</p>
                    <div className="flex flex-wrap gap-4 mt-6 relative z-10">
                        <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2 border border-white/20">
                            <DollarSign size={16} className="text-green-400" />
                            <span className="text-sm font-medium">Est. Cost: {result.estimatedCostPerPersonUSD}/person</span>
                        </div>
                        <button className="bg-white text-slate-900 px-4 py-2 rounded-lg flex items-center gap-2 font-bold text-sm hover:bg-slate-100 transition-colors">
                            <Download size={16} /> Save Plan
                        </button>
                    </div>
                </div>

                <div className="p-8">
                  <div className="space-y-8">
                    {result.itinerary.map((day) => (
                      <div key={day.day} className="relative pl-8 border-l-2 border-slate-100 last:border-0 pb-8 last:pb-0">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-white"></div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">Day {day.day}: {day.theme}</h4>
                        
                        <div className="space-y-4 mt-4">
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <span className="text-xs font-bold text-primary-600 uppercase tracking-wider block mb-1">Morning</span>
                                <p className="text-slate-700 text-sm">{day.morning}</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <span className="text-xs font-bold text-accent-600 uppercase tracking-wider block mb-1">Afternoon</span>
                                <p className="text-slate-700 text-sm">{day.afternoon}</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">Evening</span>
                                <p className="text-slate-700 text-sm">{day.evening}</p>
                            </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 bg-orange-50 p-6 rounded-xl border border-orange-100">
                    <h5 className="font-bold text-orange-800 flex items-center gap-2 mb-3">
                        <List size={20} /> Essential Packing List
                    </h5>
                    <div className="flex flex-wrap gap-2">
                        {result.recommendedPacking.map((item, idx) => (
                            <span key={idx} className="bg-white px-3 py-1 rounded-full text-sm text-orange-900 border border-orange-100 shadow-sm">
                                {item}
                            </span>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
