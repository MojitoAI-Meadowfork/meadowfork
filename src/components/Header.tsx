import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Desktop Left Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <a href="#menu" className="text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
              OUR MENU
            </a>
            <a href="#mission" className="text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
              OUR MISSION
            </a>
            <a href="#market" className="text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
              THE MARKET
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          {/* Center Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link to="/">
              <h1 className="text-xl sm:text-2xl font-light tracking-wide text-foreground">
                meadowfork
              </h1>
            </Link>
          </div>
          
          {/* Desktop Right Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <a href="#locations" className="text-xs uppercase tracking-wide hover:opacity-70 transition-opacity">
              LOCATIONS
            </a>
            <Link to="/order">
              <button className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-xs uppercase tracking-wide hover:opacity-90 transition-opacity">
                ORDER
              </button>
            </Link>
          </div>

          {/* Mobile: Just ORDER button on right */}
          <div className="lg:hidden">
            <Link to="/order">
              <button className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs uppercase tracking-wide hover:opacity-90 transition-opacity">
                ORDER
              </button>
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 flex flex-col gap-3 border-t border-border pt-4">
            <a href="#menu" className="text-sm uppercase tracking-wide hover:opacity-70 transition-opacity">
              OUR MENU
            </a>
            <a href="#mission" className="text-sm uppercase tracking-wide hover:opacity-70 transition-opacity">
              OUR MISSION
            </a>
            <a href="#market" className="text-sm uppercase tracking-wide hover:opacity-70 transition-opacity">
              THE MARKET
            </a>
            <a href="#locations" className="text-sm uppercase tracking-wide hover:opacity-70 transition-opacity">
              LOCATIONS
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
