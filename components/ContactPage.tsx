import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary-600 to-accent-500 py-16 px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-primary-600 mb-6 text-center">Contact Us</h1>
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-slate-700 font-semibold mb-2">Name</label>
            <input type="text" id="name" name="name" required className="w-full px-4 py-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div>
            <label htmlFor="email" className="block text-slate-700 font-semibold mb-2">Email</label>
            <input type="email" id="email" name="email" required className="w-full px-4 py-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div>
            <label htmlFor="message" className="block text-slate-700 font-semibold mb-2">Message</label>
            <textarea id="message" name="message" required className="w-full px-4 py-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" rows={4} />
          </div>
          <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg shadow-lg transition-colors">Send</button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
