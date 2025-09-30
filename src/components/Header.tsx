import { useState } from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#menu" className="text-sm tracking-wide hover:opacity-70 transition-opacity">
              OUR MENU
            </a>
            <a href="#mission" className="text-sm tracking-wide hover:opacity-70 transition-opacity">
              OUR MISSION
            </a>
            <a href="#market" className="text-sm tracking-wide hover:opacity-70 transition-opacity">
              THE MARKET
            </a>
          </div>
          
          <div className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-2xl font-light tracking-wide text-foreground">
              meadowfork
            </h1>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#outpost" className="text-sm tracking-wide hover:opacity-70 transition-opacity">
              OUTPOST
            </a>
            <a href="#catering" className="text-sm tracking-wide hover:opacity-70 transition-opacity">
              CATERING
            </a>
            <a href="#locations" className="text-sm tracking-wide hover:opacity-70 transition-opacity">
              LOCATIONS
            </a>
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm tracking-wide hover:opacity-90 transition-opacity">
              ORDER
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
