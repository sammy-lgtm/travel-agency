import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PackagesSection } from './components/PackagesSection';
import { AIPlanner } from './components/AIPlanner';
import { Footer } from './components/Footer';
import DestinationsSection from './components/DestinationsSection';
import PackagesPage from './components/PackagesPage';
import ContactPage from './components/ContactPage';
import SignIn from './components/SignIn';

const MainPage: React.FC = () => (
  <div className="min-h-screen font-sans">
    <Navbar />
    <Hero />
    {/* Popular Packages */}
    <PackagesSection />
    {/* AI Planner Section */}
    <AIPlanner />
    {/* Destinations Section */}
    <DestinationsSection />
    {/* Testimonials */}
    <section className="py-20 bg-primary-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute right-0 top-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
           <div className="absolute left-0 bottom-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
           <div className="text-center mb-16">
               <h2 className="text-3xl font-bold mb-4">Traveler Stories</h2>
               <p className="text-primary-200">See what our community has to say about their journeys.</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                   {name: "Sarah Jenkins", role: "Adventure Lover", text: "The AI Planner was a game changer! It found hidden gems in Kyoto I would never have found on my own.", img: "https://randomuser.me/api/portraits/women/44.jpg"},
                   {name: "Michael Chen", role: "Family Traveler", text: "Booking the Swiss Alps package was seamless. Everything from the hotel to the train passes was handled perfectly.", img: "https://randomuser.me/api/portraits/men/32.jpg"},
                   {name: "Emma Wilson", role: "Solo Backpacker", text: "Continental made my first solo trip to Bali feel so safe and organized. The support team is amazing!", img: "https://randomuser.me/api/portraits/women/68.jpg"}
               ].map((t, i) => (
                   <div key={i} className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:bg-white/20 transition-colors">
                       <div className="flex items-center gap-4 mb-6">
                           <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full border-2 border-accent-500" />
                           <div>
                               <h4 className="font-bold">{t.name}</h4>
                               <p className="text-xs text-primary-200">{t.role}</p>
                           </div>
                       </div>
                       <p className="italic text-slate-200">"{t.text}"</p>
                   </div>
               ))}
           </div>
        </div>
    </section>
    {/* Newsletter */}
    <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-3xl p-12 text-center md:text-left md:flex items-center justify-between shadow-2xl shadow-accent-500/20">
                <div className="mb-8 md:mb-0 md:w-1/2 text-white">
                    <h2 className="text-3xl font-bold mb-2">Get Exclusive Offers</h2>
                    <p className="opacity-90">Subscribe to our newsletter and save 20% on your first trip.</p>
                </div>
                <div className="md:w-1/2 max-w-md">
                    <div className="bg-white p-2 rounded-xl flex">
                        <input type="email" placeholder="Your email address" className="w-full px-4 outline-none text-slate-900" />
                        <button className="bg-slate-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">Subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <Footer />
  </div>
);

const App: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<MainPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/packages" element={<PackagesPage />} />
            </Routes>
        </Router>
    );
};

export default App;
