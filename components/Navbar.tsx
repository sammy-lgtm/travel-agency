import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-primary-600 to-primary-400 p-2 rounded-lg text-white">
            <Globe size={24} />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-slate-900' : 'text-white'}`}>
            Continental
          </span>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 ${scrolled ? 'text-slate-600' : 'text-slate-100'}`}>
          <Link to="/" className="hover:text-primary-500 font-medium transition-colors">Home</Link>
          <a href="#packages" className="hover:text-primary-500 font-medium transition-colors">Packages</a>
          <a href="#planner" className="hover:text-primary-500 font-medium transition-colors">AI Planner</a>
          <a href="#destinations" className="hover:text-primary-500 font-medium transition-colors">Destinations</a>
          <Link to="/contact" className="hover:text-primary-500 font-medium transition-colors">Contact</Link>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/signin" className={`${scrolled ? 'text-slate-900' : 'text-white'} hover:text-primary-500 font-medium flex items-center gap-2`}>
            <User size={18} /> Sign In
          </Link>
          <Link to="/contact" className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-accent-500/30 flex items-center justify-center">
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary-500"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} className={scrolled ? 'text-slate-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 flex flex-col p-6 gap-4 animate-fade-in-down">
          <Link to="/" className="text-slate-600 font-medium text-lg" onClick={() => setIsOpen(false)}>Home</Link>
          <a href="#packages" className="text-slate-600 font-medium text-lg" onClick={() => setIsOpen(false)}>Packages</a>
          <a href="#planner" className="text-slate-600 font-medium text-lg" onClick={() => setIsOpen(false)}>AI Planner</a>
          <a href="#destinations" className="text-slate-600 font-medium text-lg" onClick={() => setIsOpen(false)}>Destinations</a>
          <Link to="/contact" className="text-slate-600 font-medium text-lg" onClick={() => setIsOpen(false)}>Contact</Link>
          <hr className="border-slate-100 my-2" />
          <Link to="/contact" className="bg-primary-600 text-white w-full py-3 rounded-xl font-bold text-center" onClick={() => setIsOpen(false)}>
            Book a Trip
          </Link>
        </div>
      )}
    </nav>
  );
};
