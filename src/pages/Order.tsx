import { ShoppingBag, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '@/components/Footer';
import orderHeroSalad from '@/assets/order-hero-salad.jpg';

const Order = () => {
  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <nav className="flex items-center justify-between">
            {/* Desktop Left Nav */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              <a href="#gift" className="text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
                Gift
              </a>
              <a href="#rewards" className="text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
                Rewards • 0 points
              </a>
              <a href="#menu" className="text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
                Menu
              </a>
            </div>
            
            {/* Center Logo */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <Link to="/">
                <h1 className="text-xl sm:text-2xl font-light tracking-wide text-foreground">
                  meadowfork
                </h1>
              </Link>
            </div>
            
            {/* Desktop Right Nav */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-6">
              <button className="border border-foreground text-foreground px-5 py-2 rounded-full text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
                Order
              </button>
              <button className="hover:opacity-70 transition-opacity" aria-label="Shopping bag">
                <ShoppingBag className="w-5 h-5" />
              </button>
              <button className="hover:opacity-70 transition-opacity" aria-label="User account">
                <User className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Right Nav */}
            <div className="lg:hidden flex items-center gap-3">
              <button className="border border-foreground text-foreground px-4 py-1.5 rounded-full text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
                Order
              </button>
              <button className="hover:opacity-70 transition-opacity" aria-label="Shopping bag">
                <ShoppingBag className="w-5 h-5" />
              </button>
              <button className="hover:opacity-70 transition-opacity" aria-label="User account">
                <User className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16 grid lg:grid-cols-2">
        {/* Left Side - Store Selection */}
        <div className="bg-background flex items-center justify-center px-4 sm:px-6 py-16 lg:py-0 min-h-[50vh] lg:min-h-screen">
          <div className="max-w-md">
            <p className="text-sm sm:text-base mb-2 text-foreground/80">Welcome!</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 sm:mb-8 text-foreground">
              Select a store to purchase
            </h2>
            <button className="bg-hero-lime hover:opacity-90 transition-opacity px-6 py-3 rounded-full text-sm uppercase tracking-wide text-foreground font-medium">
              Find stores
            </button>
          </div>
        </div>

        {/* Right Side - Hero Image */}
        <div className="bg-muted min-h-[50vh] lg:min-h-screen">
          <img 
            src={orderHeroSalad} 
            alt="Delicious salad bowl" 
            className="w-full h-full object-cover"
          />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Order;
