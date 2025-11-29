import React, { useState } from 'react';
import { Mail, Zap, Globe, HeartHandshake, Feather, ShieldCheck } from 'lucide-react';

// Component for the Hero Section
const HeroSection: React.FC = () => (
  <section className="relative h-[60vh] md:h-[80vh] bg-gray-900 flex items-center justify-center p-4">
    {/* Background Image/Overlay for Aesthetic */}
    <div
      className="absolute inset-0 bg-cover bg-center opacity-30"
      style={{
        backgroundImage: 'url(https://placehold.co/1920x1080/7e3b00/ffffff?text=Artisan+Background+Crafts)',
      }}
    ></div>
    <div className="relative z-10 text-center text-white max-w-4xl mx-auto">
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4">
        Discover Handcrafted Perfection.
      </h1>
      <p className="text-lg sm:text-xl font-light mb-8 opacity-90">
        Unique goods made with love and passion by independent artists and makers from around the globe.
      </p>
      <button className="bg-amber-500 hover:bg-amber-600 transition-colors duration-200 text-gray-900 font-bold py-3 px-8 rounded-xl shadow-lg transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-amber-500 focus:ring-opacity-50 text-base md:text-lg">
        Explore the Collections
      </button>
    </div>
  </section>
);

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex flex-col items-start p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
    <div className="p-3 mb-4 bg-amber-100 rounded-full text-amber-600">
      {icon}
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const FeaturesSection: React.FC = () => (
  <section id="features" className="py-16 md:py-24 bg-gray-50">
    <div className="container mx-auto px-4 max-w-7xl">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">Why Artisan Alley?</h2>
      <p className="text-lg text-center text-gray-600 max-w-2xl mx-auto mb-12">
        We bridge the gap between passion and commerce, focusing on authenticity and quality.
      </p>
      <div className="grid gap-8 md:grid-cols-3">
        <FeatureCard
          icon={<HeartHandshake className="w-6 h-6" />}
          title="Curated Selection"
          description="Every artist and product is hand-picked to ensure exceptional quality, originality, and craftsmanship."
        />
        <FeatureCard
          icon={<Feather className="w-6 h-6" />}
          title="Direct from Maker"
          description="Support independent creators directly. No middlemen mean more profit goes back to the artists."
        />
        <FeatureCard
          icon={<Globe className="w-6 h-6" />}
          title="Sustainable & Ethical"
          description="Find products made with eco-friendly materials and ethical production practices you can feel good about."
        />
      </div>
    </div>
  </section>
);

//0Testimonials OR Product Highlights
const HighlightCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md border-t-4 border-amber-500">
    <div className="p-4 mb-4 bg-amber-500 rounded-full text-white">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const ProductHighlightsSection: React.FC = () => (
  <section id="highlights" className="py-16 md:py-24">
    <div className="container mx-auto px-4 max-w-7xl">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">More Than Just Shopping</h2>
      <div className="grid gap-8 md:grid-cols-3">
        <HighlightCard
          icon={<Zap className="w-8 h-8" />}
          title="Unique Stories"
          description="Each piece comes with a rich story about the maker, the inspiration, and the crafting process."
        />
        <HighlightCard
          icon={<Globe className="w-8 h-8" />}
          title="Global Community"
          description="Connect with a worldwide network of art lovers and supporting the creative economy."
        />
        <HighlightCard
          icon={<ShieldCheck className="w-8 h-8" />}
          title="100% Secure Shopping"
          description="Your transactions are protected with the highest level of security and our buyer protection guarantee."
        />
      </div>
    </div>
  </section>
);

// Component for Contact Section (Pricing OR Contact)
const ContactSection: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log("Contact form submitted!");
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000); // Reset after 5 seconds
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-100">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center">Partner with Artisan Alley</h2>
          <p className="text-lg text-gray-600 mb-8 text-center">
            Are you a maker? Have a question? Get in touch with our team.
          </p>
          <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Message / Partnership Interest</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-amber-500 focus:border-amber-500 resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gray-900 hover:bg-gray-800 transition-colors duration-200 text-white font-bold py-3 px-4 rounded-xl shadow-md transform hover:scale-[1.005] active:scale-[0.995] focus:outline-none focus:ring-4 focus:ring-gray-900 focus:ring-opacity-50"
              disabled={isSubmitted}
            >
              {isSubmitted ? 'Message Sent!' : 'Send Inquiry'}
            </button>
            {isSubmitted && (
              <p className="text-center text-sm text-green-600 mt-4">
                Thank you for your interest! We will be in touch soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

// Component for the Footer
const Footer: React.FC = () => (
  <footer className="bg-gray-900 text-white py-10">
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-2 md:col-span-1">
          <h4 className="text-2xl font-bold text-amber-500 mb-3">Artisan Alley</h4>
          <p className="text-gray-400 text-sm">Crafted with passion. Shared with the world.</p>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Shop</h5>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Ceramics</a></li>
            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Jewelry</a></li>
            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Textiles</a></li>
            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Woodwork</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Company</h5>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">About Us</a></li>
            <li><a href="#features" className="text-gray-400 hover:text-amber-500 transition-colors">Our Mission</a></li>
            <li><a href="#contact" className="text-gray-400 hover:text-amber-500 transition-colors">Careers</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold mb-3">Support</h5>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">FAQ</a></li>
            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">Terms & Privacy</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} Artisan Alley. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" aria-label="Mail" className="hover:text-amber-500 transition-colors"><Mail className="w-5 h-5" /></a>
          <a href="#" aria-label="Social Link 1" className="hover:text-amber-500 transition-colors">
            {/* Generic Social Icon Placeholder */}
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="#" aria-label="Social Link 2" className="hover:text-amber-500 transition-colors">
            {/* Generic Social Icon Placeholder */}
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.4-.4 2.8-.8 4-1.2z"/></svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
);
// Main App Component (Required by Next.js in a typical setup)
const Home: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-white text-gray-900">
      <style dangerouslySetInnerHTML={{
        __html: `
          body { 
            scroll-behavior: smooth; 
          }
        `,
      }} />
      
      {/* Navigation (Simple, to anchor the page) */}
      <nav className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 max-w-7xl flex justify-between items-center py-4">
          <a href="#" className="text-2xl font-bold text-gray-900 tracking-wider">Artisan Alley</a>
          <div className="space-x-4 hidden sm:flex">
            <a href="#features" className="text-gray-600 hover:text-amber-600 transition-colors">Features</a>
            <a href="#highlights" className="text-gray-600 hover:text-amber-600 transition-colors">Highlights</a>
            <a href="#contact" className="text-gray-600 hover:text-amber-600 transition-colors">Contact</a>
          </div>
          <button className="sm:hidden text-gray-600 hover:text-amber-600">
            {/* Hamburger Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
          </button>
        </div>
      </nav>

      <main>
        <HeroSection />
        <FeaturesSection />
        <ProductHighlightsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Home;