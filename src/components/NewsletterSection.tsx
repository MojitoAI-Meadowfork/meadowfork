import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email submitted:', email);
  };

  return (
    <section className="bg-background py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          <div>
            <p className="text-xs sm:text-sm tracking-widest mb-3 sm:mb-4 uppercase">
              JOIN OUR NEWSLETTER
            </p>
            <p className="text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
              Sign up for exclusive promos, new menu drops, store openings, and more.
            </p>
            
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 sm:px-6 py-3 sm:py-4 border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
              />
              <button
                type="submit"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
                aria-label="Submit"
              >
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </form>
          </div>
          
          <div>
            <p className="text-xs sm:text-sm tracking-widest mb-3 sm:mb-4 uppercase">
              DOWNLOAD THE APP
            </p>
            <div className="space-y-2 sm:space-y-3">
              <a 
                href="#" 
                className="flex items-center gap-3 text-base sm:text-lg hover:opacity-70 transition-opacity"
              >
                iOS
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a 
                href="#" 
                className="flex items-center gap-3 text-base sm:text-lg hover:opacity-70 transition-opacity"
              >
                Android
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
